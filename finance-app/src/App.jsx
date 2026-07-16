import { useState, useEffect } from "react"


function App(){


const [page,setPage] = useState("budget")


const [month,setMonth] = useState("Июль")


// ДОХОДЫ

const [salary,setSalary] = useState("")
const [egor,setEgor] = useState("")
const [parents,setParents] = useState("")


// РАСХОДЫ

const today = new Date()
.toISOString()
.split("T")[0]


const [date,setDate] = useState(today)

const [name,setName] = useState("")

const [money,setMoney] = useState("")

const [category,setCategory] = useState("Продукты")


const [expenses,setExpenses] = useState([])


const [editId,setEditId] = useState(null)


const [loaded,setLoaded] = useState(false)





useEffect(()=>{


const saved =
JSON.parse(localStorage.getItem("budget")) || {}



const data =
saved[month] || {}



setSalary(data.salary || "")

setEgor(data.egor || "")

setParents(data.parents || "")


setExpenses(data.expenses || [])



setLoaded(true)


},[month])






useEffect(()=>{


if(!loaded){
return
}



const saved =
JSON.parse(localStorage.getItem("budget")) || {}



saved[month]={


salary,

egor,

parents,

expenses


}



localStorage.setItem(

"budget",

JSON.stringify(saved)

)



},[
salary,
egor,
parents,
expenses,
month,
loaded
])
function addExpense(){


if(name === "" || money === ""){
  return
}



if(editId !== null){


setExpenses(

expenses.map((item)=>


item.id === editId

?

{

...item,

name:name,

money:Number(
money.replace(",", ".")
),

category:category,

date:date

}

:

item


)

)



setEditId(null)



}else{


const newExpense = {


id:Date.now(),


name:name,


money:Number(
money.replace(",", ".")
),


category:category,


date:date


}



setExpenses([

...expenses,

newExpense

])


}



setName("")

setMoney("")


}





function editExpense(item){


setName(item.name)

setMoney(String(item.money))

setCategory(item.category)

setDate(item.date)


setEditId(item.id)


}




function deleteExpense(id){


setExpenses(

expenses.filter(

(item)=>

item.id !== id

)

)


}





const totalIncome =
  Number(salary || 0) +
  Number(egor || 0) +
  Number(parents || 0) || 0





const totalExpense =

expenses.reduce(

(sum,item)=>

sum + item.money,

0

)





const balance = 
  (totalIncome || 0) - (totalExpense || 0)






const categoryTotal = {}



expenses.forEach((item)=>{


if(categoryTotal[item.category]){


categoryTotal[item.category]+=item.money


}else{


categoryTotal[item.category]=item.money


}


})





return (

<div className="app">


<div className="card">



<div className="tabs">


<button

className={
page==="budget"

?

"active-tab"

:

""

}

onClick={()=>setPage("budget")}

>

Мой бюджет

</button>



<button

className={
page==="analysis"

?

"active-tab"

:

""

}

onClick={()=>setPage("analysis")}

>

Анализ расходов

</button>



</div>
{
page === "budget" ? (

<>


<h1>
Мой бюджет
</h1>



<select

value={month}

onChange={(e)=>setMonth(e.target.value)}

>

<option>Январь</option>
<option>Февраль</option>
<option>Март</option>
<option>Апрель</option>
<option>Май</option>
<option>Июнь</option>
<option>Июль</option>
<option>Август</option>
<option>Сентябрь</option>
<option>Октябрь</option>
<option>Ноябрь</option>
<option>Декабрь</option>


</select>




<div className="income">


<div>

<h3>Зарплата</h3>

<input

placeholder="BYN"

value={salary}

onChange={(e)=>setSalary(e.target.value)}

/>

</div>



<div>

<h3>Стипендия Егора</h3>

<input

placeholder="BYN"

value={egor}

onChange={(e)=>setEgor(e.target.value)}

/>

</div>



<div>

<h3>Родители</h3>

<input

placeholder="BYN"

value={parents}

onChange={(e)=>setParents(e.target.value)}

/>

</div>


</div>





<div className="summary">


<div>

Доходы

<br/>

{totalIncome.toFixed(2).replace(".", ",")} BYN

</div>



<div>

Потрачено

<br/>

{totalExpense.toFixed(2).replace(".", ",")} BYN

</div>



<div>

Осталось

<br/>

{balance.toFixed(2).replace(".", ",")} BYN

</div>


</div>





<h2>
Добавить
</h2>



<input

type="date"

value={date}

onChange={(e)=>setDate(e.target.value)}

/>




<input

placeholder="На что потратила?"

value={name}

onChange={(e)=>setName(e.target.value)}

/>




<input

placeholder="Сумма BYN"

value={money}

onChange={(e)=>setMoney(e.target.value)}

/>




<select

value={category}

onChange={(e)=>setCategory(e.target.value)}

>

<option>Продукты</option>
<option>Дом</option>
<option>Красота</option>
<option>Транспорт</option>
<option>Отдых</option>
<option>Другое</option>

</select>




<button onClick={addExpense}>

{editId ? "Сохранить" : "Добавить"}

</button>





<h2>
История расходов
</h2>



{
expenses.map((item)=>(


<div className="expense-card" key={item.id}>


<div>

{item.date}

<br/>

{item.category}

<br/>

{item.name}

</div>



<div>

-{item.money.toFixed(2)} BYN


<br/>


<button onClick={()=>editExpense(item)}>
✏
</button>


<button onClick={()=>deleteExpense(item.id)}>
×
</button>


</div>


</div>


))

}


</>


) : (



<>


<h1>
Анализ расходов
</h1>


<h2>
{month} 2026
</h2>




{
Object.entries(categoryTotal).map(
([cat,sum])=>(


<div className="expense-card" key={cat}>


<span>
{cat}
</span>


<b>
{sum.toFixed(2)} BYN
</b>


</div>


)

)

}




<h2>

Всего:

{totalExpense.toFixed(2)} BYN

</h2>


</>


)

}




</div>

</div>

)

}


export default App