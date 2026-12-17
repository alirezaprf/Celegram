package db

import (
	"Celegram/models"
	"fmt"
	"os"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	glogger "gorm.io/gorm/logger"
)

var dsn = os.Getenv("CELEGRAM_DATABASE_URL")
var db *gorm.DB
var db_err error

func Init() {
	db, db_err = gorm.Open(postgres.Open(dsn), &gorm.Config{

		Logger: glogger.Default.LogMode(glogger.Silent),
	})
	if db_err != nil {
		panic("failed to connect database")
	}
	fmt.Println("Connected to PostgreSQL")
	err := db.AutoMigrate(&models.User{}, &models.Contact{}, &models.Group{}, &models.Channel{}, &models.Chat{}, &models.Message{})

	if err != nil {
		fmt.Println("Database migration failed")
		panic(err.Error())
	}

	_ = db.Exec("ALTER TABLE chats ADD CONSTRAINT unique_user_combination UNIQUE (user_a, user_b)")

}
func Close() {
	dbInstance, _ := db.DB()
	dbInstance.Close()
}

func DB() *gorm.DB {
	return db
}
