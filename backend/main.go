package main

import "Celegram/db"

func main() {
	
	db.Init()
	defer db.Close()
}