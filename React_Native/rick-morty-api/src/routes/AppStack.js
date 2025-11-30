import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import CharacterListScreen from "../screens/CharacterListScreen";
import CharacterDetailScreen from "../screens/CharacterDetailScreen";

const Stack = createStackNavigator();

export default function AppStack() {
    return (
        <Stack.Navigator
            initialRouteName="CharacterList"
            screenOptions={{
                headerStyle: { backgroundColor: '#3C3E44' },
                headerTintColor: '#fff',
                headerTitleStyle: { fontWeight: 'bold' },
            }}
        >
            <Stack.Screen
                name="CharactersList"
                component={ CharacterListScreen }
                options={{ title: 'Personagens do Rick and Morty' }}
            />
            <Stack.Screen
                name="CharacterDetail"
                component={ CharacterDetailScreen }
                options={({ route }) => ({ title: route.params.title })}
            />
        </Stack.Navigator>
    );
}