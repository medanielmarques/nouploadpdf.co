import { getOptionalEnv } from "@/lib/env"

type DownloadOption = {
  description: string
  href: string | null
  id: string
  label: string
}

type DownloadGroup = {
  items: DownloadOption[]
  note?: string
  platform: string
}

export function getDownloadCatalog() {
  const version = getOptionalEnv("DOWNLOAD_VERSION")

  const groups: DownloadGroup[] = [
    {
      platform: "Windows",
      items: [
        {
          id: "windows-installer",
          label: "Download for Windows",
          description: "Installer",
          href: getOptionalEnv("DOWNLOAD_WINDOWS_URL"),
        },
      ],
    },
    {
      platform: "macOS",
      items: [
        {
          id: "macos-apple-silicon",
          label: "Download for macOS",
          description: "Apple Silicon",
          href: getOptionalEnv("DOWNLOAD_MACOS_APPLE_SILICON_URL"),
        },
        {
          id: "macos-intel",
          label: "Download for macOS",
          description: "Intel-Based",
          href: getOptionalEnv("DOWNLOAD_MACOS_INTEL_URL"),
        },
      ],
    },
    {
      platform: "Linux",
      note: "Only latest Linux distros are supported (webkit2gtk-4.1+).",
      items: [
        {
          id: "linux-deb",
          label: "Download for Linux",
          description: "DEB Package",
          href: getOptionalEnv("DOWNLOAD_LINUX_DEB_URL"),
        },
        {
          id: "linux-rpm",
          label: "Download for Linux",
          description: "RPM Package",
          href: getOptionalEnv("DOWNLOAD_LINUX_RPM_URL"),
        },
      ],
    },
  ]

  return {
    groups,
    version,
  }
}

export type { DownloadGroup, DownloadOption }
