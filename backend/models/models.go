package models

import (
	"time"
)

type Category struct {
	ID uint `gorm:"primarykey" json:"id"`
	Name string `gorm:"not null" json:"name"`
	Type string `gorm:"not null" json:"type"` //income/expense
	CreatedAt time.Time `json:"created_at"`
}

type Transactions struct {
	ID uint `gorm:"primarykey" json:"id"`
	Amount float64 `gorm:"not null" json:"amount"`
	CategoryId uint `gorm:"not null" json:"category_id"`
	Category Category `gorm:"foreignKey:CategoryId" json:"category"`
	Description string `json:"description"`
	Date time.Time `gorm:"not null" json:"date"`
	CreateAt time.Time `json:"created_at"`
}
