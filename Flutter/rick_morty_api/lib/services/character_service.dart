import 'dart:convert';

import 'package:rick_morty_api/models/character_model.dart';
import 'package:http/http.dart' as http;

class CharacterService {
  
  final String baseUrl = 'https://rickandmortyapi.com/api/character/';

  Future<List<CharacterModel>> fetchCharacters() async {
    final response = await http.get(Uri.parse(baseUrl));
    
    if (response.statusCode == 200) {
      final data = jsonDecode(response.body);
      final List results= data['results'];
      return results.map((json) => CharacterModel.fromJson(json)).toList();
    }
    else {
      throw Exception('Falha ao carregar personagens');
    }
  }

  Future<CharacterModel> fetchCharacterDetails(int id) async {
    final response = await http.get(Uri.parse('$baseUrl$id'));

    if (response.statusCode == 200) {
      return CharacterModel.fromJson(jsonDecode(response.body));
    }
    else {
      throw Exception('Falha ao carregar detalhes do personagem $id');
    }
  }
}