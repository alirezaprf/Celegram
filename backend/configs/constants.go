package configs

import "os"

var JWT_SECRET = []byte(os.Getenv("CELEGRAM_JWT_SECRET"))
