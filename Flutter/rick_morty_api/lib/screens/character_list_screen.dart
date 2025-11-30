import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../services/character_service.dart';
import '../models/character_model.dart';

class CharacterListScreen extends StatelessWidget {
  const CharacterListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Personagens do Rick and Morty')),
      body: FutureBuilder<List<CharacterModel>>(
        future: CharacterService().fetchCharacters(),
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Center(child: CircularProgressIndicator());
          }

          if (snapshot.hasError) {
            return Center(
              child: Text(
                'Erro: ${snapshot.error}',
                style: const TextStyle(color: Colors.white),
              ),
            );
          }

          if (!snapshot.hasData || snapshot.data!.isEmpty) {
            return const Center(
              child: Text('Nenhum personagem encontrado.', 
              style: TextStyle(color: Colors.white)
              ),
            );
          }

          final characters = snapshot.data!;

          return ListView.builder(
            itemCount: characters.length,
            itemBuilder: (context, index) {
              final character = characters[index];
              return Card(
                color: const Color(0xFF3C3E44),
                child: ListTile(
                  leading: Image.network(character.image, width: 60, height: 60, fit: BoxFit.cover,),
                  title: Text('${character.status} - ${character.species}', style: const TextStyle(color: Colors.white70)),
                  onTap: () {
                    context.go('/details/${character.id}');
                  },
                ),
              );
            },
          );
        },
      ),
    );
  }
}
