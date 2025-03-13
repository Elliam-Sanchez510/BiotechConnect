import React from 'react'
import { Text, View, StyleSheet } from 'react-native'

export function Juegos() {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Binevenidos al apartado de juegos</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    text: {
        fontSize: 20,
        color: '#333',
    },
})

export default Juegos;