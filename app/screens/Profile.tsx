import React, { useState } from 'react';
import { Text, View, StyleSheet, ScrollView, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import ProfileImage from './profile/ProfileImage';
import StatusIndicator from './profile/StatusIndicator';
import OptionsList from './profile/OptionsList';
import { clearCredentials } from "../utils/auth";

interface ProfileProps {
    navigation: any;
}

const Profile = ({ navigation }: ProfileProps): JSX.Element => {
    const [profileImage, setProfileImage] = useState('https://picsum.photos/100');
    const [username] = useState('Usuario123');
    const [isOnline] = useState(true);

    const handleChangeImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissionResult.granted) {
            Alert.alert('Permiso denegado', 'No se puede acceder a la galería.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.All,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setProfileImage(result.assets[0].uri);
        }
    };

    const handleLogout = async () => {
        try {
            const result = await clearCredentials();
            if (result.success) {
                navigation.replace('Login');
            } else {
                Alert.alert('Error', result.message);
            }
        } catch (error) {
            Alert.alert('Error', 'Hubo un problema al cerrar sesión.');
        }
    };

    const options = [
        { title: 'Privacidad', icon: 'lock-closed-outline', navigateTo: 'Privacy' },
        { title: 'Seguridad', icon: 'shield-outline', navigateTo: 'Security' },
        { title: 'Compartir perfil', icon: 'share-outline', navigateTo: 'ShareProfile' },
        { title: 'Centro de actividades', icon: 'time-outline', navigateTo: 'ActivityCenter' },
        { title: 'Guardado', icon: 'bookmark-outline', navigateTo: 'Saved' },
        { title: 'Modo oscuro', icon: 'moon-outline', navigateTo: 'DarkMode' },
        { title: 'Cerrar sesión', icon: 'log-out-outline', navigateTo: handleLogout } // handleLogout como función
    ];

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.profileContainer}>
                <ProfileImage imageUri={profileImage} onChangeImage={handleChangeImage} />
            </View>

            <Text style={styles.username}>{username}</Text>

            <StatusIndicator isOnline={isOnline} />

            <OptionsList options={options} onNavigate={navigation.navigate} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        alignItems: 'center',
        backgroundColor: '#f4f4f9',
        flexGrow: 1,
    },
    profileContainer: {
        position: 'relative',
        marginBottom: 20,
        alignItems: 'center',
    },
    username: {
        fontSize: 26,
        fontWeight: '600',
        color: '#2C3E50',
        marginBottom: 10,
    },
});

export default Profile;
