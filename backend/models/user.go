package models

import (
	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

type User struct {
	ID        uint `gorm:"primaryKey"`
	FirstName string
	LastName  string
	Phone     string `gorm:"unique"`
	Username  string `gorm:"unique"`
	Password  string
	Image     string `gorm:"unique"`
	Bio       string
}

// BeforeSave is a GORM hook that is called before saving a record.
func (u *User) BeforeSave(tx *gorm.DB) (err error) {
	// Hash the password before saving
	cost := bcrypt.DefaultCost + 5 // 15
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(u.Password), cost)
	if err != nil {
		return err
	}
	u.Password = string(hashedPassword)
	return nil
}
