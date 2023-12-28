package models

type Contact struct {
	UserID      uint `gorm:"primaryKey"`
	ContactID   uint `gorm:"primaryKey"`
	ContactName string

	// Foreign keys
	User    User `gorm:"foreignKey:UserID"`
	Contact User `gorm:"foreignKey:ContactID"`
}
