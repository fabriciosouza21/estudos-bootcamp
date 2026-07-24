mutation{
   createAccount(account:{
   	name: "fabricio"
    balance: 10000
  }){
    id
  }
  
  updateAccount(account:{
    id: 10
    name: "fabricio",
    balance: 2000
  }){
    id
    name
    balance
  }
  
  deleteAccount(id:10)
}

query {
    {
  getAccount(id: 1){
    id
    name
    balance
  }
  getAccounts {
    id
    name
    balance
  }
}
}