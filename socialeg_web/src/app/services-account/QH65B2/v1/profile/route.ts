import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    attributes: [
      {
        attributeId: "profile.attribute.topic",
        status: "answered",
        options: [
          { optionId: "profile.option.topic.swiftui", isSelected: true },
          { optionId: "profile.option.topic.swift", isSelected: true },
          { optionId: "profile.option.topic.visionos", isSelected: true },
          { optionId: "profile.option.topic.macos", isSelected: true },
          { optionId: "profile.option.topic.ios", isSelected: true }
        ]
      }
    ]
  });
}
