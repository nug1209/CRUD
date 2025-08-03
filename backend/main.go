package main

import (
	"log"
	"os"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/joho/godotenv"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

type Item struct {
	ID          uint   `json:"id" gorm:"primaryKey"`
	Title       string `json:"title"`
	Description string `json:"description"`
}

var DB *gorm.DB

func main() {
	// Load environment variables
	if err := godotenv.Load(); err != nil {
		log.Println("No .env file found")
	}

	// Connect to database
	var err error
	dsn := os.Getenv("DATABASE_URL")
	if dsn == "" {
		dsn = "host=localhost user=postgres password=postgres dbname=crud_db port=5432"
	}
	
	DB, err = gorm.Open(postgres.Open(dsn), &gorm.Config{})
	if err != nil {
		panic("Failed to connect to database")
	}

	// Auto migrate the schema
	DB.AutoMigrate(&Item{})

	// Initialize Fiber
	app := fiber.New()

	// Add CORS middleware
	app.Use(cors.New(cors.Config{
		AllowOrigins: "http://localhost:5173", // React app default port
		AllowHeaders: "Origin, Content-Type, Accept",
	}))

	// Routes
	app.Get("/api/items", getItems)
	app.Get("/api/items/:id", getItem)
	app.Post("/api/items", createItem)
	app.Put("/api/items/:id", updateItem)
	app.Delete("/api/items/:id", deleteItem)

	// Start server
	log.Fatal(app.Listen(":8000"))
}

func getItems(c *fiber.Ctx) error {
	var items []Item
	DB.Find(&items)
	return c.JSON(items)
}

func getItem(c *fiber.Ctx) error {
	id := c.Params("id")
	var item Item
	if err := DB.First(&item, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Item not found"})
	}
	return c.JSON(item)
}

func createItem(c *fiber.Ctx) error {
	item := new(Item)
	if err := c.BodyParser(item); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid input"})
	}
	DB.Create(&item)
	return c.JSON(item)
}

func updateItem(c *fiber.Ctx) error {
	id := c.Params("id")
	item := new(Item)
	if err := DB.First(&item, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Item not found"})
	}
	if err := c.BodyParser(item); err != nil {
		return c.Status(400).JSON(fiber.Map{"error": "Invalid input"})
	}
	DB.Save(&item)
	return c.JSON(item)
}

func deleteItem(c *fiber.Ctx) error {
	id := c.Params("id")
	var item Item
	if err := DB.First(&item, id).Error; err != nil {
		return c.Status(404).JSON(fiber.Map{"error": "Item not found"})
	}
	DB.Delete(&item)
	return c.SendStatus(204)
}
