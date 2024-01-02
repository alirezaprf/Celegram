package handlers

import (
	"github.com/labstack/echo/v4"
)

func ServerStart() {
	r := echo.New()

	router := r.Group("/api/v1")

	AuthRouter(router)
	UserRouter(router)
	ContactsRouter(router)
	ChatsRouter(router)
	GroupRouter(router)

	

	// router.Run("localhost:8080")
	r.Start("0.0.0.0:1323")
}
