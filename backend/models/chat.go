package models

import "time"

type Chat struct {
	ID        uint `gorm:"primaryKey"`
	UserA     uint
	UserB     uint
	CreatedAt time.Time 

	// Foreign keys
	UserAInfo User `gorm:"foreignKey:UserA"`
	UserBInfo User `gorm:"foreignKey:UserB"`
}
