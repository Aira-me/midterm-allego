const express= require('express');
const app= express ();
const port= 3005;

 const data={
    "cars":[
        {id: 1, make: "Toyota", model:"Camry", year:"2023", color:"Silver", quantity:"15", dealer:"Toyota of Glendale"},
        {id: 2, make: "Honda", model:"Civic", year:"2024", color:"Black", quantity:"20", dealer:"Honda Downtown"},
        {id: 3, make: "Ford", model:"F-150", year:"2023", color:"White", quantity:"10", dealer:"Ford of North Hollywood"},
        {id: 4, make: "Chevrolet", model:"Tahoe", year:"2024", color:"Red", quantity:"8", dealer:"Chevy Malibu"},
        {id: 5, make: "Nissan", model:"Rogue", year:"2023", color:"Blue", quantity:"12", dealer:"Nissan of Burbank"},
        {id: 6, make: "BMW", model:"X5", year:"2024", color:"Gray", quantity:"5", dealer:"BMW Encino"},
        {id: 7, make: "Mercedes-Benz", model:"C-Class", year:"Black", color:"Silver", quantity:"7", dealer:"MB of Bev Hills"},
        {id: 8, make: "Hyundai", model:"Elantra", year:"2024", color:"White", quantity:"18", dealer:"Hyundai of A"}

    ],

    "developer":[
        {name:"Airame F. Allego"}
    ]
 }

 app.use(express.json());

 app.get('api/developer',(req,res)=>{
    res.status(200).json(data.developer);
 })

  app.get('api/cars',(req,res)=>{
    res.status(200).json(data.cars);
 })

 app.get('api/cars/2024',(req,res)=>{
    const cars_years= data.cars.filter(car=>car.year ==="2024")
    res.status(200).json(cars_years);
 })
 
 app.get('api/cars/:id',(req,res)=>{
    const id=req.params.id
    const carId= data.cars.find(car=>car.cid===id)

    res.status(200).json(id);//unya raka
 })

 app.post('api/cars',(req,res)=>{
    const newCar= req.body
    data.cars=[...data.cars,newCar]
    res.status(200).json({message:"New Car Added Successfully"})
 })

app.put('api/cras/:id',(req,res)=>{
    const id=req.params.id
    const updateCarData=req.body
    const index=data.cars.findIndex(cars=>car.cid=== id)

    if(index=== -1)
        return res.status(404).json({message:"Car Not Found"})

data.cars[index].make=updateCarData.make;
data.cars[index].model=updateCarData.model;
data.cars[index].year=updateCarData.year;
data.cars[index].color=updateCarData.color;
data.cars[index].quantity=updateCarData.quantity;
data.cars[index].dealer=updateCarData.dealer;

res.status(200).json(data.cars[index])
})

app.delete('api/cras/:id',(req,res)=>{
    const id=req.params.id
    const carsIndex=data.cars.findIndex(car=>car.cid=== id)

    if (carsIndex=== -1)
         return res.status(404).json({message:"Car Not Found"})

    data.cars.splice(carsIndex,1)
    res.status(200).json({message:"Deletetd Successfully"})
})

 app.listen(port,() =>{
    console.log(`This listen to http://localhost:${port}`)
 })