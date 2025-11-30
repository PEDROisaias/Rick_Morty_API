import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../screens/character_detail_screen.dart';
import '../screens/character_list_screen.dart';

final GoRouter appRouter = GoRouter(
  initialLocation: '/',
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => const CharacterListScreen(),
      routes: [
        GoRoute(
          path: 'details/:id',
          builder: (context, state) {
            final characterId = int.parse(state.pathParameters['id']!);
            return CharacterDetailScreen(characterId: characterId);
          },  
        ),
      ],
    ),
  ],
);
  