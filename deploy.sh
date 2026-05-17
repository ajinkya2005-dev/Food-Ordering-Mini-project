#!/bin/bash
cd /Users/ajinkyapatil/Downloads/FoodOrderingSystem/FoodOrderingSystem
mvn clean package -f pom.xml
rm -rf /Users/ajinkyapatil/Downloads/apache-tomcat-10.1.53/webapps/FoodOrderingSystem
rm -f /Users/ajinkyapatil/Downloads/apache-tomcat-10.1.53/webapps/FoodOrderingSystem.war
cp target/FoodOrderingSystem-1.0-SNAPSHOT.war /Users/ajinkyapatil/Downloads/apache-tomcat-10.1.53/webapps/FoodOrderingSystem.war
echo "✅ Deployed! Open http://localhost:8080/FoodOrderingSystem/index.html"
