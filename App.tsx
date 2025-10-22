import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import {Feather} from '@expo/vector-icons'


import telaCatalogo from "./src/components/telaCatalogo";
import telaContato from "./src/components/telaContato";
import telaHome from "./src/components/telaHome";


const Tabs = createBottomTabNavigator();

export default function App () {
  return(
    <NavigationContainer>
      <Tabs.Navigator screenOptions={{headerShown:false}}>
        <Tabs.Screen name="Home" component = {telaHome}
        options={{
          tabBarIcon:() => <Feather name="home" color={'blue'} size={30}/>,
        }}/>

         <Tabs.Screen name="Catálogo" component = {telaCatalogo}
        options={{
          tabBarIcon:() => <Feather name="monitor" color={'blue'} size={30}/>,
        }}/>

         <Tabs.Screen name="Contato" component = {telaContato}
        options={{
          tabBarIcon:() => <Feather name="compass" color={'blue'} size={30}/>,
        }}/>


        
      </Tabs.Navigator>
    </NavigationContainer>
  )
}