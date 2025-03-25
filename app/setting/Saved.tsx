import React from 'react';
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export function Saved() {
    const handleAddRecipe = () => {
        // Lógica para agregar una receta
        console.log('Agregar Favoritos');
    };

    const handleViewSavedRecipes = () => {
        // Lógica para ver recetas guardadas
        console.log('Ver guardados');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Recetas Guardadas</Text>

            <TouchableOpacity style={styles.option} onPress={handleAddRecipe}>
                <Ionicons name="add-circle-outline" size={24} color="#333" />
                <Text style={styles.optionText}>Agregar Favorito</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.option} onPress={handleViewSavedRecipes}>
                <Ionicons name="folder-open-outline" size={24} color="#333" />
                <Text style={styles.optionText}>Ver Guardados</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
        backgroundColor: '#f4f4f9',
    },
    title: {
        fontSize: 26,
        fontWeight: '600',
        color: '#2C3E50',
        marginBottom: 20,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 10,
        backgroundColor: '#FFF',
        borderRadius: 10,
        marginVertical: 5,
        width: '100%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    optionText: {
        fontSize: 16,
        marginLeft: 10,
        color: '#333',
    },
});

export default Saved;
