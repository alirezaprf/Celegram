package handlers

import (
	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"
)

func ServerStart() {
	r := echo.New()

	// Add CORS middleware to allow requests from all origins
	r.Use(middleware.CORSWithConfig(middleware.CORSConfig{
		AllowOrigins: []string{"*"},
		AllowHeaders: []string{echo.HeaderOrigin, echo.HeaderContentType, echo.HeaderAccept},
	}))

	router := r.Group("/api/v1")

	AuthRouter(router)
	UserRouter(router)
	ContactsRouter(router)
	ChatsRouter(router)
	GroupRouter(router)

	// router.Run("localhost:8080")
	r.Start("0.0.0.0:1323")
}
