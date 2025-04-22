import React from 'react';
import { View, StyleSheet, Text, useWindowDimensions } from 'react-native';

interface ProgressBarProps {
    current: number;
    total: number;
    color?: string;
    backgroundColor?: string;
    height?: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
    current,
    total,
    color = '#4CAF50',
    backgroundColor = '#e0e0e0',
    height = 10,
}) => {
    const { width } = useWindowDimensions();
    const progressPercentage = (current / total) * 100;

    return (
        <View style={[styles.container, { width: width * 0.9 }]}>
            <Text style={styles.progressText}>
                Pregunta {current} de {total}
            </Text>
            <View style={[styles.background, { 
                backgroundColor, 
                height,
                borderRadius: height / 2 
            }]}>
                <View
                    style={[
                        styles.progress,
                        {
                            width: `${progressPercentage}%`,
                            backgroundColor: color,
                            height,
                            borderRadius: height / 2
                        },
                    ]}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignSelf: 'center',
        marginVertical: 20,
    },
    background: {
        width: '100%',
        overflow: 'hidden',
    },
    progress: {},
    progressText: {
        textAlign: 'center',
        marginBottom: 8,
        fontWeight: '600',
        color: '#333',
        fontSize: 14,
    },
});

export default ProgressBar;