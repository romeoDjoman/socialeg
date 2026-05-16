import 'package:flutter/material.dart';
import 'package:flutter_animate/flutter_animate.dart';

class SkeletonContainer extends StatelessWidget {
  final double width;
  final double height;
  final double borderRadius;

  const SkeletonContainer({
    super.key,
    this.width = double.infinity,
    this.height = 20,
    this.borderRadius = 8,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      width: width,
      height: height,
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.onSurface.withOpacity(0.05),
        borderRadius: BorderRadius.circular(borderRadius),
      ),
    ).animate(onPlay: (controller) => controller.repeat()).shimmer(
        duration: 1200.ms,
        color: Theme.of(context).colorScheme.onSurface.withOpacity(0.1));
  }
}

class NewsCardSkeleton extends StatelessWidget {
  const NewsCardSkeleton({super.key});

  @override
  Widget build(BuildContext context) {
    return const Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        SkeletonContainer(height: 200, borderRadius: 24),
        SizedBox(height: 16),
        SkeletonContainer(width: 100, height: 16),
        SizedBox(height: 12),
        SkeletonContainer(width: double.infinity, height: 24),
        SizedBox(height: 8),
        SkeletonContainer(width: 200, height: 24),
      ],
    );
  }
}

class ResourceCardSkeleton extends StatelessWidget {
  const ResourceCardSkeleton({super.key});

  @override
  Widget build(BuildContext context) {
    return const Row(
      children: [
        SkeletonContainer(width: 100, height: 100, borderRadius: 16),
        SizedBox(width: 16),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              SkeletonContainer(width: 80, height: 12),
              SizedBox(height: 8),
              SkeletonContainer(width: double.infinity, height: 20),
              SizedBox(height: 4),
              SkeletonContainer(width: 150, height: 20),
            ],
          ),
        ),
      ],
    );
  }
}
