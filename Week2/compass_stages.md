# Compass Aggregations tab: stages to paste

Open Compass > PeopleDB > people > **Aggregations** tab > **Add stage**.
Use the exact field names from the CSV (`education`, `age`, `gender`, `salary`, `maritalStatus`).

## Tutorial
Stage 1 `$match`
```
{ education: "Bachelor", age: { $gte: 21 } }
```
Stage 2 `$group` (average age)
```
{ _id: "$gender", Avg: { $avg: "$age" } }
```
Add to the same `$group`: min and max age
```
MinAge: { $min: "$age" },
MaxAge: { $max: "$age" },
```
Add to the same `$group`: salary
```
MaxSalary: { $max: "$salary" },
MinSalary: { $min: "$salary" },
AvgSalary: { $avg: "$salary" }
```

## Lab tasks
1. `$match` `{ education: "Master" }`, then `$group`
```
{ _id: "$maritalStatus",
  AvgAge: { $avg: "$age" }, MinAge: { $min: "$age" }, MaxAge: { $max: "$age" },
  AvgSalary: { $avg: "$salary" }, MinSalary: { $min: "$salary" }, MaxSalary: { $max: "$salary" } }
```
2. `$match` `{ gender: "Female" }`, then `$group`
```
{ _id: "$age", MinSalary: { $min: "$salary" }, MaxSalary: { $max: "$salary" }, AvgSalary: { $avg: "$salary" } }
```
then `$sort` `{ _id: 1 }`
3. The same as task 2 with `{ gender: "Male" }`.
4. `$group` (no `$match`)
```
{ _id: { gender: "$gender", maritalStatus: "$maritalStatus" }, Count: { $sum: 1 } }
```
