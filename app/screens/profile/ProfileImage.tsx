import React from 'react';
import { Image, TouchableOpacity, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';

interface ProfileImageProps {
    imageUri: string;
    onChangeImage: () => Promise<void>;
}

const ProfileImage: React.FC<ProfileImageProps> = ({ imageUri, onChangeImage }) => {
    return (
        <>
            <Image source={{ uri: imageUri }} style={styles.profileImage} />
            <TouchableOpacity onPress={onChangeImage} style={styles.changeImageIcon}>
                <Ionicons name="camera-outline" size={20} color="#fff" />
            </TouchableOpacity>
        </>
    );
};

const styles = StyleSheet.create({
    profileImage: {
        width: 130,
        height: 130,
        borderRadius: 65,
        borderWidth: 3,
        borderColor: '#27AE60',
    },
    changeImageIcon: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: '#27AE60',
        borderRadius: 50,
        padding: 8,
    },
});

export default ProfileImage;
