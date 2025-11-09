package database

import (
	"budget-app/models"
	"fmt"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
	"log"
)

var DB *gorm.DB

func Connect() {
	dsn := "host=localhost user=postgres password=postgres dbname=budget_app port=5432 sslmode=disable"

	var err error
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database", err)
	}

	DB.AutoMigrate(&models.Category{}, &models.Transactions{})

	seedCategories()
}

func seedCategories() {
    var count int64
    DB.Model(&models.Category{}).Count(&count)
    if count == 0 {
        categories := []models.Category{
            {Name: "Зарплата", Type: "income"},
            {Name: "Фриланс", Type: "income"},
            {Name: "Продукты", Type: "expense"},
            {Name: "Транспорт", Type: "expense"},
            {Name: "Развлечения", Type: "expense"},
        }
        DB.Create(&categories)
        fmt.Println("Categories seeded!")
    }
}
