package main
import ("fmt";"sort";"strings";"strconv";"math";"container/heap";"container/list";"bufio";"os";"unicode")
type H []int
func (h H) Len() int{return len(h)}; func (h H) Less(i,j int) bool{return h[i]<h[j]}; func (h H) Swap(i,j int){h[i],h[j]=h[j],h[i]}
func (h *H) Push(x any){*h=append(*h,x.(int))}; func (h *H) Pop() any{o:=*h;x:=o[len(o)-1];*h=o[:len(o)-1];return x}
func main(){ r:=bufio.NewReader(os.Stdin); _=r; h:=&H{}; heap.Push(h,1); l:=list.New(); l.PushBack(1); s:=[]int{3,1}; sort.Ints(s); fmt.Println(strings.ToUpper("a"), strconv.Itoa(3), math.Sqrt(4), unicode.IsLetter('a')) }
