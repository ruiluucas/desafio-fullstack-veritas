package main

import "github.com/gin-gonic/gin"

func main() {
	router := gin.Default()
	router.GET("/tasks", GetTasks)
	router.POST("/tasks", CreateTask)
	router.PUT("/tasks/:id", UpdateTask)
	router.DELETE("/tasks/:id", DeleteTask)
	router.Run()
}