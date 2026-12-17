package main

import (
	"Celegram/configs"
	"Celegram/db"
	"Celegram/handlers"
	"log"
	"os"
)

func main() {

	if len(configs.JWT_SECRET) < 32 || os.Getenv("CELEGRAM_DATABASE_URL") == "" {
		log.Fatal("Set CELEGRAM_DATABASE_URL and CELEGRAM_JWT_SECRET (at least 32 bytes)")
	}
	db.Init()
	defer db.Close()
	handlers.ServerStart()
}
