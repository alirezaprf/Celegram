package handlers

import (
	"log"

	"github.com/gorilla/websocket"
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"
)

var upgrader2 = websocket.Upgrader{
	ReadBufferSize:  1024,
	WriteBufferSize: 1024,
}

func newRouter() *echo.Echo {
	r := echo.New()
	r.Use(middleware.BodyLimit("4M"))

	// Local React development server.
	r.Use(middleware.CORSWithConfig(middleware.CORSConfig{
		AllowOrigins: []string{"http://localhost:3000", "http://127.0.0.1:3000"},
		AllowHeaders: []string{
			echo.HeaderOrigin,
			echo.HeaderContentType,
			echo.HeaderAccept,
			echo.HeaderAuthorization, // Include Authorization header
		},
		AllowMethods: []string{echo.GET, echo.PUT, echo.POST, echo.PATCH, echo.DELETE}, // Adjust allowed methods as needed
	}))

	router := r.Group("/api/v1")

	AuthRouter(router)
	UserRouter(router)
	ContactsRouter(router)
	ChatsRouter(router)
	GroupRouter(router)

	r.GET("/ws", func(c echo.Context) error {
		ws, err := upgrader2.Upgrade(c.Response(), c.Request(), nil)
		if err != nil {
			return err
		}
		defer ws.Close()
		ws.SetReadLimit(65536)

		// Handle the WebSocket connection here
		for {
			// Read message from the client
			messageType, p, err := ws.ReadMessage()
			if err != nil {
				return err
			}

			// Write message back to the client
			err = ws.WriteMessage(messageType, p)
			if err != nil {
				return err
			}
		}

	})

	return r
}

func ServerStart() {
	log.Fatal(newRouter().Start("127.0.0.1:1323"))
}
