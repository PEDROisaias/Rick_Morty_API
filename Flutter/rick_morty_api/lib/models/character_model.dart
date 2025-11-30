import 'package:flutter/material.dart';

class CharacterModel {
  final int id;
  final String name;
  final String status;
  final String species;
  final String image;
  final String origin;
  final String location;
  final String gender;

  CharacterModel({
    required this.id,
    required this.name,
    required this.status,
    required this.species,
    required this.image,
    required this.origin,
    required this.location,
    required this.gender
  });

  factory CharacterModel.fromJson(Map<String, dynamic> json) {
    return CharacterModel(
      id: json['id'],
      name: json['name'],
      status: json['status'],
      species: json['species'],
      image: json['image'],
      origin: json['origin']['name'],
      location: json['location']['name'],
      gender: json['gender'],
    );
  }
}