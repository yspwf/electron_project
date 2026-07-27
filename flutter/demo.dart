import 'dart:html' as html;
import 'dart:js_util' as js_util;
import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text('Electron + Flutter')),
        body: Center(
          child: FutureBuilder<String>(
            future: _getMessageFromElectron(),
            builder: (context, snapshot) {
              if (snapshot.hasData) {
                return Text('Message from Electron: ${snapshot.data}');
              } else if (snapshot.hasError) {
                return Text('Error: ${snapshot.error}');
              }
              return const CircularProgressIndicator();
            },
          ),
        ),
      ),
    );
  }

  Future<String> _getMessageFromElectron() async {
    try {
      final electronAPI = js_util.getProperty<Object?>(
        html.window,
        'electronAPI',
      );

      if (electronAPI == null) {
        return 'window.electronAPI is not available';
      }

      final promise = js_util.callMethod<Object>(
        electronAPI,
        'getMessage',
        const [],
      );

      final result = await js_util.promiseToFuture<Object?>(promise);
      return result?.toString() ?? '';
    } catch (e) {
      return 'Failed to get message: $e';
    }
  }
}