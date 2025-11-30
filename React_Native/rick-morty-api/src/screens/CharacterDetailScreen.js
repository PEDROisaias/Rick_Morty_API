import React, { useState, useEffect }  from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';


export default function CharacterDetailScreen() {
    const { id } = route.params;
    const [character, setCharacter] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCharacterDetails();
    }, []);

    const fetchCharacterDetails = async () => {
        try {
            const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
            const json = await response.json();
            setCharacter(json);
            setLoading(false);
        } 
        catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <View style={[ styles.container, styles.center ]}>
                <ActivityIndicator size="large" color="#00ff00" />
            </View>
        );
    }

    return (
        <ScrollView style={ styles.container }>
            <Image source={{ uri: character.image }} style={ styles.detailImage } />
            <View style={ styles.detailContent }>
                <Text style={styles.detailName}> { character.name } </Text>

                <View style={ styles.detailRow }>
                    <Text style={ styles.detailLabel }> Status: </Text>
                    <Text style={ styles.detailValue }> { character.status } </Text>
                </View>

                <View style={ styles.detailRow }>
                    <Text style={ styles.detailLabel }> Espécie: </Text>
                    <Text style={ styles.detailValue }> { character.species } </Text>
                </View>

                <View style={ styles.detailRow }>
                    <Text style={ styles.detailLabel }> Gênero: </Text>
                    <Text style={ styles.detailValue }> { character.gender } </Text>
                </View>

                <View style={ styles.divider } />

                <Text style={styles.sectionHeader}> Origem </Text>
                <Text style={styles.detailValue}> { character.location?.name } </Text>

                <Text style={[ styles.sectionHeader, { marginTop: 15}]}> Localização Atual: </Text>
                <Text style={styles.detailValue}> { character.location?.name } </Text>
            </View>
        </ScrollView>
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
    },

    detailImage: {
        width: '100%',
        height: 300,
        resizeMode: 'cover',
    },

    detailContent: {
        padding: 20,
        paddingBottom: 40,
    },

    detailName: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },

    detailRow: {
        flexDirection: 'row',
        marginBottom: 5,
    },

    detailLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#9e9e9e',
        marginRight: 5,
    },

    detailValue: {
        fontSize: 16,
        color: '#fff',
    },

    divider: {
        height: 1,
        backgroundColor: '#555',
        marginVertical: 15,
    },

    sectionHeader: {
        fontSize: 18,
        color: '#9e9e9e',
        marginBottom: 5,
    },
});