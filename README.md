# lastPractice

general goal let user sign up login view profile - all with authintication with jwt token proovided

types -> Shared -> {name , email, password } && {email, password } && { publicUser} && { auth response + token + user}

server -> { dbuser } && { auth request + jwtpayload} && { jwtpayload req with user id }

server :

util -> generate toke with jwt + mapUser With no password

<!-- api post "/signup" -> get credentials {name , email, password } - validate all fields || err -> check if user already exisits || err -> hashpassword || err -> create user {} -> add user to users list -> generate token new User -> return 201 token + user

api post "/login" -> get credentials {email, password } - validate all fields || err -> check if user already exisits || err -> compare password || err -> generate token Exisitn user -> return 201 token + user -->

<!--
api get "/user" -> Middleware for auth token( req (client) check headers || err ->  check for token ->  jwt verify token -> decode user -> add user to req || err  -> NEXT()   ) -> get decoded user from req from jwt -> find decoded userId with user.id in users || err ->  return 200 user -->

client:

<!-- types -> view  - "login"  | "signup | "profile" | action: || "login" | "signup" -->

api layer ->

base api constants -

fetch || axios

fetch ("/signup" , post {name , email, password })

fetch ("/login", post {email, password })

fetch ("/user" , get, headers auth = token from local storage (for now))

|
|

> > > create custom hook - useAuth() - states + setters + handleauth(action: || "login" | "signup" ) + handlLogin + handleSignup + getUser (useffect)

App - use state for displaying -> view - "login" | "signup | "profile" - render components base on view

create forms compoentn for auth views

handleSubmit() name , email ,id - setters - handle auth
