package handlers

import (
	"bytes"
	"encoding/json"
	"fmt"
	"mime/multipart"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"strings"
	"testing"
	"time"

	"Celegram/configs"
	"Celegram/db"
	"github.com/gorilla/websocket"
)

func TestProtectedRoutes(t *testing.T) {
	router := newRouter()
	for _, path := range []string{"users/", "users/checktoken", "users/contacts/", "chats"} {
		req := httptest.NewRequest("GET", "/api/v1/"+path, nil)
		rec := httptest.NewRecorder()
		router.ServeHTTP(rec, req)
		if rec.Code != 400 && rec.Code != 401 {
			t.Errorf("%s returned %d without a token", path, rec.Code)
		}
	}
}

func TestIncompleteSignup(t *testing.T) {
	rec := httptest.NewRecorder()
	newRouter().ServeHTTP(rec, httptest.NewRequest("POST", "/api/v1/register", nil))
	if rec.Code != http.StatusBadRequest {
		t.Fatal(rec.Code)
	}
}

func TestEchoFrame(t *testing.T) {
	server := httptest.NewServer(newRouter())
	defer server.Close()
	conn, _, err := websocket.DefaultDialer.Dial("ws"+strings.TrimPrefix(server.URL, "http")+"/ws", nil)
	if err != nil {
		t.Fatal(err)
	}
	defer conn.Close()
	conn.SetReadDeadline(time.Now().Add(5 * time.Second))
	if err := conn.WriteMessage(websocket.TextMessage, []byte("hello")); err != nil {
		t.Fatal(err)
	}
	kind, body, err := conn.ReadMessage()
	if err != nil || kind != websocket.TextMessage || string(body) != "hello" {
		t.Fatal("unexpected echo", err)
	}
}

// Only run against the disposable PostgreSQL service in CI.
func TestAccountLifecycle(t *testing.T) {
	if os.Getenv("CELEGRAM_TEST_DATABASE") != "disposable" {
		t.Skip("requires disposable PostgreSQL")
	}
	if len(configs.JWT_SECRET) < 32 || os.Getenv("CELEGRAM_DATABASE_URL") == "" {
		t.Fatal("missing test configuration")
	}
	db.Init()
	defer db.Close()
	root := t.TempDir()
	if err := os.MkdirAll(root+"/frontend/public", 0700); err != nil {
		t.Fatal(err)
	}
	if err := os.Mkdir(root+"/backend", 0700); err != nil {
		t.Fatal(err)
	}
	cwd, err := os.Getwd()
	if err != nil {
		t.Fatal(err)
	}
	defer os.Chdir(cwd)
	if err := os.Chdir(root + "/backend"); err != nil {
		t.Fatal(err)
	}
	r := newRouter()
	token := ""
	send := func(method, path, contentType string, body []byte) []byte {
		t.Helper()
		req := httptest.NewRequest(method, "/api/v1/"+path, bytes.NewReader(body))
		req.Header.Set("Content-Type", contentType)
		if token != "" {
			req.Header.Set("Authorization", "Bearer "+token)
		}
		rec := httptest.NewRecorder()
		r.ServeHTTP(rec, req)
		if rec.Code != 200 {
			t.Fatalf("%s %s returned %d", method, path, rec.Code)
		}
		return rec.Body.Bytes()
	}
	id := fmt.Sprint(time.Now().UnixNano())
	form := url.Values{"username": {"test" + id}, "password": {id + id}}
	var buf bytes.Buffer
	w := multipart.NewWriter(&buf)
	for k, v := range form {
		w.WriteField(k, v[0])
	}
	w.WriteField("firstname", "Demo")
	w.WriteField("lastname", "User")
	w.WriteField("phonenumber", id)
	file, err := w.CreateFormFile("image", "avatar.png")
	if err != nil {
		t.Fatal(err)
	}
	file.Write([]byte("test image"))
	if err := w.Close(); err != nil {
		t.Fatal(err)
	}
	send("POST", "register", w.FormDataContentType(), buf.Bytes())
	login := func() {
		token = ""
		data := send("POST", "login", "application/x-www-form-urlencoded", []byte(form.Encode()))
		var auth struct{ Token string }
		if json.Unmarshal(data, &auth) != nil || auth.Token == "" {
			t.Fatal("missing session token")
		}
		token = auth.Token
	}
	login()
	send("PATCH", "users/", "application/json", []byte(`{"first_name":"Updated","last_name":"User","bio":"Hello"}`))
	login()
	profile := send("GET", "users/", "", nil)
	var user map[string]any
	if json.Unmarshal(profile, &user) != nil || user["first_name"] != "Updated" || user["password"] != nil {
		t.Fatal("unexpected profile")
	}
}
