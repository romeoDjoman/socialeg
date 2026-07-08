import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    data: {
      attributes: {
        firstName: "Romy",
        lastName: "Developer",
        email: "romy@developer.apple.com",
        membershipTypes: ["ad19", "ee2"]
      }
    },
    meta: {
      environment: {
        appStoreConnect: "https://appstoreconnect.apple.com",
        certificatesIDsProfiles: "https://developer.apple.com/account/resources/",
        feedbackAssistant: "https://feedbackassistant.apple.com"
      }
    }
  });
}
