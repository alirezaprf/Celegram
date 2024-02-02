package handlers

import (
	// "net/http"

	"github.com/labstack/echo/v4"
	"github.com/labstack/echo/v4/middleware"
)

func ServerStart() {
	r := echo.New()

	// Add CORS middleware to allow requests from all origins
	r.Use(middleware.CORSWithConfig(middleware.CORSConfig{
		AllowOrigins: []string{"*"},
		AllowHeaders: []string{
			echo.HeaderOrigin,
			echo.HeaderContentType,
			echo.HeaderAccept,
			echo.HeaderAuthorization, // Include Authorization header
		},
		AllowMethods: []string{echo.GET, echo.PUT, echo.POST, echo.DELETE}, // Adjust allowed methods as needed
	}))

	router := r.Group("/api/v1")

	AuthRouter(router)
	UserRouter(router)
	ContactsRouter(router)
	ChatsRouter(router)
	GroupRouter(router)

	// Start the server on all interfaces
	r.Start("0.0.0.0:1323")
}
