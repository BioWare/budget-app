package main

import (
    "budget-app/database"
    "budget-app/models"
    "time"
    "github.com/gin-gonic/gin"
)

func main() {
    database.Connect()
    
    r := gin.Default()
    
    // CORS
    r.Use(func(c *gin.Context) {
        c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
        c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE")
        c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type")
        if c.Request.Method == "OPTIONS" {
            c.AbortWithStatus(204)
            return
        }
        c.Next()
    })

    // Categories
    r.GET("/categories", getCategories)
    
    // Transactions
    r.GET("/transactions", getTransactions)
    r.POST("/transactions", createTransaction)
    r.DELETE("/transactions/:id", deleteTransaction)
    
    // Stats
    r.GET("/stats", getStats)

    r.Run(":8080")
}

func getCategories(c *gin.Context) {
    var categories []models.Category
    database.DB.Find(&categories)
    c.JSON(200, categories)
}

func getTransactions(c *gin.Context) {
    var transactions []models.Transactions
    database.DB.Preload("Category").Order("date DESC").Find(&transactions)
    c.JSON(200, transactions)
}

type CreateTransactionInput struct {
    Amount      float64   `json:"amount" binding:"required"`
    CategoryID  uint      `json:"category_id" binding:"required"`
    Description string    `json:"description"`
    Date        time.Time `json:"date" binding:"required"`
}

func createTransaction(c *gin.Context) {
    var input CreateTransactionInput
    if err := c.ShouldBindJSON(&input); err != nil {
        c.JSON(400, gin.H{"error": err.Error()})
        return
    }

    transaction := models.Transactions{
        Amount:      input.Amount,
        CategoryId:  input.CategoryID,
        Description: input.Description,
        Date:        input.Date,
    }

    database.DB.Create(&transaction)
    database.DB.Preload("Category").First(&transaction, transaction.ID)
    c.JSON(201, transaction)
}

func deleteTransaction(c *gin.Context) {
    id := c.Param("id")
    database.DB.Delete(&models.Transactions{}, id)
    c.JSON(200, gin.H{"message": "deleted"})
}

func getStats(c *gin.Context) {
    var totalIncome, totalExpense float64
    
    database.DB.Table("transactions").
        Joins("JOIN categories ON transactions.category_id = categories.id").
        Where("categories.type = ?", "income").
        Select("COALESCE(SUM(amount), 0)").
        Scan(&totalIncome)
    
    database.DB.Table("transactions").
        Joins("JOIN categories ON transactions.category_id = categories.id").
        Where("categories.type = ?", "expense").
        Select("COALESCE(SUM(amount), 0)").
        Scan(&totalExpense)

    c.JSON(200, gin.H{
        "total_income":  totalIncome,
        "total_expense": totalExpense,
        "balance":       totalIncome - totalExpense,
    })
}
