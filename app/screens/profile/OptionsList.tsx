import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Option {
    title: string;
    icon: string;
    navigateTo: string | (() => Promise<void>);
}

interface OptionsListProps {
    options: Option[];
    onNavigate: (screen: string | (() => Promise<void>)) => void;
}

const OptionsList: React.FC<OptionsListProps> = ({ options, onNavigate }) => {
    return (
        <View style={styles.optionsContainer}>
            {options.map((option, index) => (
                <TouchableOpacity
                    key={index}
                    style={styles.optionItem}
                    onPress={() => {
                        if (typeof option.navigateTo === 'string') {
                            onNavigate(option.navigateTo); // Si es un string, navega
                        } else {
                            option.navigateTo(); // Si es una función, ejecuta la función
                        }
                    }}
                >
                    <Ionicons name={option.icon as keyof typeof Ionicons.glyphMap} size={24} color="#333" />
                    <Text style={styles.optionText}>{option.title}</Text>
                </TouchableOpacity>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    optionsContainer: {
        width: '100%',
        marginTop: 20,
    },
    optionItem: {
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

export default OptionsList;
