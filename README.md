# Restaurant Menu- CroissantCat Cuisine

## by: Antonio De la Merced

## Description 
* This project is an Full-stack web application that allows users to manage a restaurant menu. Users can view, add, edit, and filter menu items. The api was build with REACT, and the backend uses Node.js, Express, and MongoDB. 

## Features 
* View all Menu Items 
* Filter menu items by category using query strings
* Add new menu items
* Fetch data dynamically using custom useFetch hook
* Navigation using React Router

## How to Run 
1. Start Backend
* Open Terminal
* Run the Following: - cd backend 
                     - npm install
                     - node server.js

2. Start FrontEnd
* Open another terminal 
* Run the Followin:  -cd frontend
                     -npm install 
                     -npm run dev

## API Routes
* GET http://localhost:3000/menu
<img src="frontend/images/1.png" width="600">

* POST /menu 

* PUT http://localhost:3000/menu/id
<img src="frontend/images/2.png" width="600">

* DELETE /menu/:id 

## How to Use 
* Open browser at http://localhost:5173

* View menu items on the home page
<img src="frontend/images/3.png" width="600">

* Click Add Item to create a new menu item
<img src="frontend/images/4.png" width="600">

* Click Edit Item to update existing items
<img src="frontend/images/5.png" width="600">

* Use category filter to test query strings
<img src="frontend/images/6.png" width="600">

## Author 
* Antonio De la Merced
* CS234W