import React from "react";
import { Text, View, ScrollView, Image } from "react-native";
import { style } from "./style";



export default function telaCatalogo() {
    return (
        <View style={style.container}>
            <Text style={style.titulo}> Catálogo</Text>
            <ScrollView>
                <Text style={style.titulo2}>Nossos Vinhos</Text>
                <Text style={style.texto}>Trabalhamos com o melhor
                    vinho dos seguintes tipos: vinho branco, vinho rose,
                    vinho tinto e vinho seco.</Text>
                    <View>
                        <Image source={require('../../../assets/vinho-branco.jpg')} />
                        <Text style={style.texto2}>Vinho leve, refrescante
                            e levemente cítrico de cor amarelo palha. Perfeito
                            com carnes brancas e massa ao ponto.
                        </Text>
                    </View>
                    <View>
                        <Image/>
                        <Text style={style.texto2}>
                            Vinho rose fresco intenso e macio da cor rosa
                            pálido. Perfeito com saladas e aperitivos.
                        </Text>
                    </View>
                    <View style={style.texto2}></View>
            </ScrollView>


        </View>
    )
}