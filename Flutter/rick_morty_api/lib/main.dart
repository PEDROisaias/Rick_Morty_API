import 'package:flutter/material.dart';
import 'package:rick_morty_api/routes/app_router.dart';

void main() {
  runApp(const MainApp());
}

class MainApp extends StatelessWidget {
  const MainApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'Rick and Morty API',
      theme: ThemeData(
        brightness: Brightness.dark,
        primarySwatch: Colors.green,
        scaffoldBackgroundColor: const Color(0xFF24282F),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0XFF3C3E44),
        ),
      ),
      routerConfig: appRouter,
    );
  }
}
