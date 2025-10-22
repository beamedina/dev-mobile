import React from "react";
import { Text, View} from "react-native";
import {style} from "./style";

export default function telaHome () {
    return(
        <View style={style.container}>
            <Text style={style.titulo}> Início</Text>
            <Text style={style.titulo2}>Adega Preferida</Text>
            <Text style={style.texto}>Aqui você encontra os melhores e mais saborosos vinhos.</Text>

        </View>
    )
}