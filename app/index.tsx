import {useEffect, useState} from "react";
import * as SecureStore from 'expo-secure-store';
import {Redirect} from "expo-router";

export default function index() {
    const [loggedInUser, setLoggedInUser] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuthStatus = async () => {
            try {
                const token = await SecureStore.getItemAsync('accessToken');
                setLoggedInUser(token ? true : false);
            } catch (error) {
                console.error('Error reading from SecureStore:', error);
                setLoggedInUser(false);
            } finally {
                setLoading(false);
            }
        };

        checkAuthStatus();
    }, []);

    if (loading) {
        return <></>; // You might want to show a loading spinner here
    }

    return (
        <Redirect href={!loggedInUser ? '/(routes)/onboarding' : '/(tabs)'} />
    );
}