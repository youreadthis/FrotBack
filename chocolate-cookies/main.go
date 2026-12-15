package main

import (
	"bufio"
	"fmt"
	"os"
	"strconv"
	"strings"
)

func main() {
	input := bufio.NewScanner(os.Stdin)
	var count int
	for {
		fmt.Print("Сколько печений с шоколадом приготовить? ")
		if !input.Scan() {
			return
		}
		n, err := strconv.Atoi(strings.TrimSpace(input.Text()))
		if err == nil && n > 0 {
			count = n
			break
		}
		fmt.Println("Введите целое число больше нуля.")
	}

	const baseCount = 12
	ingredients := []struct {
		name  string
		grams float64
	}{
		{"Пшеничная мука", 180},
		{"Сливочное масло", 100},
		{"Сахар", 90},
		{"Яйцо без скорлупы", 50},
		{"Тёмный шоколад", 120},
		{"Разрыхлитель", 4},
		{"Соль", 2},
	}

	fmt.Printf("\nПеченье с шоколадом — %d шт.\n\nИнгредиенты:\n", count)
	for _, item := range ingredients {
		grams := item.grams * float64(count) / baseCount
		weight := strings.TrimSuffix(fmt.Sprintf("%.1f", grams), ".0")
		fmt.Printf("• %s — %s г\n", item.name, strings.ReplaceAll(weight, ".", ","))
	}

	fmt.Printf(`
Приготовление:
1. Разогрейте духовку до 180 °C. Застелите противень пергаментом.
2. Разотрите мягкое масло с сахаром.
3. Разболтайте яйцо вилкой, отвесьте нужное количество и смешайте с маслом.
4. Смешайте муку, соль и разрыхлитель. Добавьте к масляной смеси.
5. Порубите шоколад и вмешайте в тесто.
6. Разделите тесто на равные порции (%d шт.), скатайте шарики и слегка
   приплюсните. Оставьте между ними 5 см. При необходимости пеките партиями.
7. Выпекайте 10–12 минут до золотистых краёв. Дайте печенью остыть
   на противне 5 минут.
`, count)
}
