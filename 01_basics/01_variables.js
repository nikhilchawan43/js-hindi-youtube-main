const accountId = 123456789
let accountEmail = "test@gmail.com"
var accountPassword = "password123"
accountCity = "Mumbai"
let accountState;

//accountId = 5

accountEmail = "new@test.com"
accountPassword = "password1890"
accountCity = "Thane"

//console.log(accountId);
/*
prefer not to use var becaue of issue in block scope and functional
scope
*/
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]);
