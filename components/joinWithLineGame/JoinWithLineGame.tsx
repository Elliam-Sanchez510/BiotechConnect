import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Alert } from 'react-native';

const { width } = Dimensions.get('window');

const columnA = [
    { id: '1', text: 'Célula' },
    { id: '2', text: 'Fotosíntesis' },
    { id: '3', text: 'ADN' },
    { id: '4', text: 'Mitocondria' },
    { id: '5', text: 'Glóbulos rojos' },
    { id: '6', text: 'Ribosomas' },
    { id: '7', text: 'Ecosistema' },
    { id: '8', text: 'Neuronas' },
];

const columnB = [
    { id: 'a', text: 'Unidad básica de los seres vivos.' },
    { id: 'b', text: 'Contiene la información genética.' },
    { id: 'c', text: 'Se encuentra en las plantas y convierte luz en energía.' },
    { id: 'd', text: 'Son responsables de la respiración celular.' },
    { id: 'e', text: 'Transportan oxígeno en la sangre.' },
    { id: 'f', text: 'Participan en la síntesis de proteínas.' },
    { id: 'g', text: 'Red de organismos que interactúan con su ambiente.' },
    { id: 'h', text: 'Transmiten impulsos nerviosos.' },
];

const correctMatches: Record<string, string> = {
    '1': 'e',
    '2': 'c',
    '3': 'b',
    '4': 'd',
    '5': 'e',
    '6': 'f',
    '7': 'g',
    '8': 'h',
};

const JoinWithLineGame = () => {
    const [selectedA, setSelectedA] = useState<string | null>(null);
    const [selectedB, setSelectedB] = useState<string | null>(null);
    const [lines, setLines] = useState<any[]>([]);

    const handleSelectA = (id: string) => {
        if (selectedA === id) {
            setSelectedA(null);
        } else {
            setSelectedA(id);
        }
    };

    const handleSelectB = (id: string) => {
        if (selectedB === id) {
            setSelectedB(null);
        } else {
            setSelectedB(id);
        }
    };

    const handleSubmit = () => {
        if (selectedA && selectedB) {
            if (correctMatches[selectedA] === selectedB) {
                setLines([...lines, { from: selectedA, to: selectedB }]);
                Alert.alert('¡Correcto!', 'Has unido correctamente las opciones.');
            } else {
                Alert.alert('Incorrecto', 'Las opciones seleccionadas no coinciden.');
            }
            setSelectedA(null);
            setSelectedB(null);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Unir con una Raya</Text>
            <View style={styles.columnsContainer}>
                <View style={styles.column}>
                    {columnA.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[styles.item, selectedA === item.id && styles.selectedItem]}
                            onPress={() => handleSelectA(item.id)}
                        >
                            <Text style={styles.itemText}>{item.text}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
                <View style={styles.column}>
                    {columnB.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={[styles.item, selectedB === item.id && styles.selectedItem]}
                            onPress={() => handleSelectB(item.id)}
                        >
                            <Text style={styles.itemText}>{item.text}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
                <Text style={styles.submitButtonText}>Comprobar</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        backgroundColor: '#f1f8e9',
        padding: width * 0.05,
    },
    title: {
        fontSize: width * 0.06,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        color: '#388e3c',
    },
    columnsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    column: {
        width: '45%',
    },
    item: {
        padding: 10,
        marginVertical: 8,
        backgroundColor: '#66bb6a',
        borderRadius: 8,
    },
    selectedItem: {
        backgroundColor: '#388e3c',
    },
    itemText: {
        fontSize: width * 0.04,
        color: '#fff',
    },
    submitButton: {
        marginTop: 20,
        padding: 15,
        backgroundColor: '#388e3c',
        borderRadius: 8,
        alignItems: 'center',
    },
    submitButtonText: {
        fontSize: width * 0.05,
        color: '#fff',
        fontWeight: 'bold',
    },
});

export default JoinWithLineGame;
