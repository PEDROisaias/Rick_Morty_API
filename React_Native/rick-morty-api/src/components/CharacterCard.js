import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

export default function CharacterCard({ item, onPress}) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <Image source={{ uri: item.image }} style={ styles.cardImage} />
            <View style={ styles.cardContent }>
                <Text style={ styles.cardTitle}> { item.name } </Text>
                <View style={ styles.statusContainer }>
                    <View
                        style={[
                            styles.statusIndicator,
                            { backgroundColor: item.status === 'Alive' ? '#55cc44' : item.status === 'Dead' ? '#d65d2e' : '#9e9e9e' }
                        ]}
                    />
                    <Text style={ styles.cardSubtitle}> { item.status} - {item.species} </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#3C3E44',
        borderRadius: 10,
        marginBottom: 20,
        overflow: 'hidden',
        flexDirection: 'row',
        elevation: 3,
    }, 

    cardImage: {
        width: 120,
        height: 120,
    },

    cardContent: {
        padding: 10,
        flex: 1,
        justifyContent: 'center',
    },

    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#f5f5f5',
        marginBottom: 5,
    },

    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    statusIndicator: {
        width: 9,
        height: 9,
        borderRadius: 5,
        marginRight: 6,
    },

    cardSubtitle: {
        fontSize: 14,
        color: '#fff'
    },
});