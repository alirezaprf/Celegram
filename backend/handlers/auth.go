package handlers

import (
	"Celegram/configs"
	"Celegram/db"
	"Celegram/middlewares"
	"Celegram/models"
	"net/http"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/labstack/echo/v4"
)

func AuthRouter(router *echo.Echo) {

	router.POST("/login", login)
	router.POST("/register", register)
}

func register(c echo.Context) error {
	username := c.FormValue("username")
	password := c.FormValue("password")
	err := db.RegisterUser(&models.User{
		Username: username,
		Password: password,
	})
	if err != nil {
		return c.String(http.StatusConflict, "User already exists")
	}
	return c.String(http.StatusOK, "User "+username+" Created")
}

func login(c echo.Context) error {
	username := c.FormValue("username")
	password := c.FormValue("password")
	user := new(models.User)
	// Throws unauthorized error
	if valid, err := db.ValidateUser(username, password, user); !valid || err != nil {
		return echo.ErrUnauthorized
	}

	// Set custom claims
	claims := &middlewares.JwtCustomClaim{
		UserId: user.ID,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(time.Hour * 24)),
		},
	}

	// Create token with claims
	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)

	// Generate encoded token and send it as response.
	t, err := token.SignedString(configs.JWT_SECRET)
	if err != nil {
		return err
	}

	return c.JSON(http.StatusOK, echo.Map{
		"token": t,
	})
}
