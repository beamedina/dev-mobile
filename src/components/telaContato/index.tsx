import React from "react";
import { Text, View} from "react-native";
import {style} from "./style";

export default function telaContato () {
    return(
        <View style={style.container}>
            <Text style={style.titulo}> Contato</Text>
            <Text style={style.titulo2}>Entre em contato conosco para comprar nossos 
                produtos
            </Text>
            <Text style={style.texto}></Text>

        </View>
    )
}