import React, { useEffect, useState } from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet, StatusBar } from 'react-native';
import CharacterCard from '../components/CharacterCard';

export default function CharacterListScreen({ navigation }) {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCharacters();
    }, []);

    const fetchCharacters = async () => {
        try {
            const response = await fetch('https://rickandmortyapi.com/api/character');
            const json = await response.json();
            setCharacters(json.results);
            setLoading(false);
        } 
        catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    if (loadind) {
        return (
            <View style={ styles.center }>
                <ActivityIndicator size="large" color="#00ff00" />
            </View>
        );
    }

    return (
        <View style={ styles.container }>
            <StatusBar barStyle="light-content
            " backgroundColor="#24282F" />
            <FlatList 
                data={characters}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <CharacterCard
                        item={item}
                        onPress={() => navigation.navigate('CharactersDetail', { id: item.id, title: item.name })}
                    />
                )}
                contentContainerStyle={ styles.listContent }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#24282F',
    },

    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#24282F',
    },

    listContent: {
        padding: 20,
    },
});