"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Wifi, MapPin, Send, CheckCircle2, Zap, Clock, Shield, Gift, TrendingUp } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

const internetOnlyPackages = [
  {
    id: "starter",
    name: "Paket Starter",
    speed: "20 Mbps",
    price: "Rp 205.350",
    installFee: "Rp 100.000",
    description: "Internet only + biaya pasang",
    hasInstallFee: true,
    category: "Internet Only",
  },
  {
    id: "value",
    name: "Paket Value",
    speed: "30 Mbps",
    price: "Rp 243.390",
    installFee: "Gratis Pasang",
    description: "Internet only",
    hasInstallFee: false,
    category: "Internet Only",
  },
  {
    id: "smart",
    name: "Paket Smart",
    speed: "50 Mbps",
    price: "Rp 254.190",
    installFee: "Gratis Pasang",
    description: "Internet only",
    hasInstallFee: false,
    category: "Internet Only",
  },
  {
    id: "family",
    name: "Paket Family",
    speed: "100 Mbps",
    price: "Rp 309.690",
    installFee: "Gratis Pasang",
    description: "Internet only",
    hasInstallFee: false,
    category: "Internet Only",
  },
  {
    id: "superuser",
    name: "Paket Superuser",
    speed: "150 Mbps",
    price: "Rp 331.890",
    installFee: "Gratis Pasang",
    description: "Internet only",
    hasInstallFee: false,
    category: "Internet Only",
  },
  {
    id: "premium",
    name: "Paket Premium",
    speed: "200 Mbps",
    price: "Rp 365.190",
    installFee: "Gratis Pasang",
    description: "Internet only",
    hasInstallFee: false,
    category: "Internet Only",
  },
  {
    id: "ultimate",
    name: "Paket Ultimate",
    speed: "300 Mbps",
    price: "Rp 444.000",
    installFee: "Gratis Pasang",
    description: "Internet only",
    hasInstallFee: false,
    category: "Internet Only",
  },
  {
    id: "ultra",
    name: "Paket Ultra",
    speed: "600 Mbps",
    price: "Rp 555.000",
    installFee: "Gratis Pasang",
    description: "Internet only",
    hasInstallFee: false,
    category: "Internet Only",
  },
  {
    id: "extreme",
    name: "Paket Extreme",
    speed: "1 Gbps",
    price: "Rp 999.000",
    installFee: "Gratis Pasang",
    description: "Internet only",
    hasInstallFee: false,
    category: "Internet Only",
  },
]

const bonusPackages = [
  {
    id: "bonus-starter",
    name: "Paket Starter",
    speed: "20 Mbps",
    price: "Rp 231.990",
    installFee: "Rp 100.000",
    bonus: "8 GB kuota HP (2 nomor)",
    description: "Internet + Bonus Kuota",
    hasInstallFee: true,
    category: "Internet + Bonus",
  },
  {
    id: "bonus-smart",
    name: "Paket Smart",
    speed: "50 Mbps (up to 75 Mbps)",
    speedDetail: "Up to 75 Mbps selama 6 bulan",
    price: "Rp 276.390",
    installFee: "Gratis Pasang",
    bonus: "10 GB kuota HP (2 nomor)",
    description: "Internet + Bonus Kuota",
    hasInstallFee: false,
    category: "Internet + Bonus",
  },
  {
    id: "bonus-family",
    name: "Paket Family",
    speed: "100 Mbps (up to 150 Mbps)",
    speedDetail: "Up to 150 Mbps selama 6 bulan",
    price: "Rp 354.090",
    installFee: "Gratis Pasang",
    bonus: "25 GB kuota HP (2 nomor)",
    description: "Internet + Bonus Kuota",
    hasInstallFee: false,
    category: "Internet + Bonus",
  },
  {
    id: "bonus-superuser",
    name: "Paket Superuser",
    speed: "150 Mbps (up to 200 Mbps)",
    speedDetail: "Up to 200 Mbps selama 6 bulan",
    price: "Rp 409.590",
    installFee: "Gratis Pasang",
    bonus: "50 GB kuota HP (3 nomor)",
    description: "Internet + Bonus Kuota",
    hasInstallFee: false,
    category: "Internet + Bonus",
  },
]

const yearlyPackages = [
  {
    id: "yearly-value",
    name: "Paket Value",
    speed: "30 Mbps (up to 50 Mbps)",
    speedDetail: "Up to 50 Mbps selama 6 bulan",
    price: "Rp 2.763.900",
    priceDetail: "Bayar 10 bulan, gratis 12 bulan",
    installFee: "Gratis Pasang",
    bonus: "10 GB kuota HP (2 nomor)",
    description: "Paket Berlangganan 1 Tahun",
    hasInstallFee: false,
    category: "Paket 1 Tahun",
  },
  {
    id: "yearly-smart",
    name: "Paket Smart",
    speed: "50 Mbps (up to 75 Mbps)",
    speedDetail: "Up to 75 Mbps selama 6 bulan",
    price: "Rp 2.985.900",
    priceDetail: "Bayar 10 bulan, gratis 12 bulan",
    installFee: "Gratis Pasang",
    bonus: "50 GB kuota HP (3 nomor)",
    description: "Paket Berlangganan 1 Tahun",
    hasInstallFee: false,
    category: "Paket 1 Tahun",
  },
  {
    id: "yearly-family",
    name: "Paket Family",
    speed: "100 Mbps (up to 150 Mbps)",
    speedDetail: "Up to 150 Mbps selama 6 bulan",
    price: "Rp 4.095.900",
    priceDetail: "Bayar 10 bulan, gratis 12 bulan",
    installFee: "Gratis Pasang",
    bonus: "50 GB kuota HP (3 nomor)",
    description: "Paket Berlangganan 1 Tahun",
    hasInstallFee: false,
    category: "Paket 1 Tahun",
  },
]

const coverageAreas = {
  desa: [
    "Desa Arahan Kidul",
    "Desa Babadan",
    "Desa Balongan",
    "Desa Brondong",
    "Desa Karanganyar",
    "Desa Karangsong",
    "Desa Kenanga",
    "Desa Lobener",
    "Desa Lobener LDR",
    "Desa Lohbener",
    "Desa Majakerta",
    "Desa Pabean Ilir",
    "Desa Panyindangan Kulon",
    "Desa Panyindangan Wetan",
    "Desa Pekandangan",
    "Desa Penganjang",
    "Desa Plumbon",
    "Desa Rambatan Kulon",
    "Desa Rambatan Wetan",
    "Desa Rawadalem",
    "Desa Sindang",
    "Desa Sindangkerta",
    "Desa Singaraja",
    "Desa Sukareja",
    "Desa Sukaurip",
    "Desa Tambak",
    "Desa Tegalurung",
    "Desa Telukagung",
    "Desa Terusan",
  ],
  perumahan: [
    "Graha Artha Residence",
    "Graha Artha Residence Tahap 3",
    "Graha Sudirman",
    "Griya Patra Laksana",
    "Griya Pepabri Permai",
    "Kelurahan Bojongsari",
    "Kelurahan Karanganyar",
    "Kelurahan Karangmalang",
    "Kelurahan Lemahabang",
    "Kelurahan Lemahmekar",
    "Kelurahan Margadadi",
    "Kelurahan Padman",
    "Margalaksana Indah 2",
    "Perum Balongan Asri 1",
    "Perum BTN Lama",
    "Perum BTN Pepabri",
    "Perum Bumi Aman Sejahtera",
    "Perum Bumi Cinderaya",
    "Perum Bumi Dermayu Indah",
    "Perum Bumi Mekar Permai",
    "Perum Bumi Prasetya Pabean Kencana",
    "Perum Graha Sentosa",
    "Perum Griya Bahari Indah",
    "Perum Margalaksana Indah 1",
    "Perum Margalaksana Indah 2",
    "Perum Taman Indah Kepandean",
    "Perumahan Balongan Asri 1",
    "Perumahan Bumi Prasetya Pabean Kencana",
    "Perumahan Citra Dharma Ayu",
    "Perumahan Gerbang Kencana",
    "Perumahan Graha Alana Indramayu (1)",
    "Perumahan Jangkar Mas Boulevard",
    "Perumahan Marga Mekar Indah",
    "Perumahan Permata Hijau",
    "Perumahan Simpang Lima Regency",
    "Perumahan Sindang Citra Sindang",
    "Pesona Citra Residence",
    "Prawira Kepolo Residence",
    "Sapphire Regency",
  ],
}

type PackageCategory = "internet-only" | "bonus" | "yearly"

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    package: "",
  })
  const [isGettingLocation, setIsGettingLocation] = useState(false)
  const [activeCategory, setActiveCategory] = useState<PackageCategory>("internet-only")
  const { toast } = useToast()

  const allPackages = [...internetOnlyPackages, ...bonusPackages, ...yearlyPackages]

  const handleGetLocation = () => {
    setIsGettingLocation(true)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          const locationUrl = `https://www.google.com/maps?q=${latitude},${longitude}`
          setFormData({ ...formData, location: locationUrl })
          setIsGettingLocation(false)
          toast({
            title: "Lokasi Berhasil Didapat",
            description: "Koordinat lokasi Anda telah disimpan",
          })
        },
        (error) => {
          setIsGettingLocation(false)
          toast({
            title: "Error",
            description: "Gagal mendapatkan lokasi. Pastikan izin lokasi diaktifkan.",
            variant: "destructive",
          })
        },
      )
    } else {
      setIsGettingLocation(false)
      toast({
        title: "Error",
        description: "Browser Anda tidak mendukung geolokasi.",
        variant: "destructive",
      })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name || !formData.location || !formData.package) {
      toast({
        title: "Form Tidak Lengkap",
        description: "Mohon lengkapi semua data terlebih dahulu",
        variant: "destructive",
      })
      return
    }

    const selectedPackage = allPackages.find((p) => p.id === formData.package)

    let message = `*Pendaftaran WiFi XL Satu Indramayu*\n\n*Nama:* ${formData.name}\n*Lokasi:* ${formData.location}\n*Paket:* ${selectedPackage?.name}\n*Kecepatan:* ${selectedPackage?.speed}\n*Harga:* ${selectedPackage?.price}`

    if (selectedPackage?.category === "Paket 1 Tahun") {
      message += `\n*Periode:* ${selectedPackage.priceDetail}`
    } else {
      message += `/bulan`
    }

    message += `\n*Biaya Pasang:* ${selectedPackage?.installFee}`

    if (selectedPackage && "bonus" in selectedPackage && selectedPackage.bonus) {
      message += `\n*Bonus:* ${selectedPackage.bonus}`
    }

    if (selectedPackage && "speedDetail" in selectedPackage && selectedPackage.speedDetail) {
      message += `\n*Info:* ${selectedPackage.speedDetail}`
    }

    message += `\n\nMohon segera ditindaklanjuti. Terima kasih!`

    const whatsappNumber = "6281234567890"
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, "_blank")

    toast({
      title: "Berhasil!",
      description: "Anda akan diarahkan ke WhatsApp untuk menyelesaikan pendaftaran",
    })
  }

  const getCurrentPackages = () => {
    switch (activeCategory) {
      case "internet-only":
        return internetOnlyPackages
      case "bonus":
        return bonusPackages
      case "yearly":
        return yearlyPackages
      default:
        return internetOnlyPackages
    }
  }

  const currentPackages = getCurrentPackages()

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
              <Wifi className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">XL Satu Indramayu</h1>
              <p className="text-xs text-muted-foreground">Internet Cepat & Terpercaya</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            Hubungi Kami
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
                <p className="text-sm font-medium text-primary">Promo Spesial Indramayu</p>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight">
                Internet Super Cepat untuk Rumah Anda
              </h2>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                Nikmati koneksi internet unlimited dengan kecepatan stabil. Cocok untuk streaming, gaming, dan bekerja
                dari rumah tanpa gangguan.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Unlimited Kuota</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Support 24/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">Gratis Instalasi</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://placehold.co/600x400?text=Modern+WiFi+Router+Setup+with+Glowing+Blue+Lights+and+Connected+Devices"
                alt="Modern WiFi router setup with glowing blue lights and connected devices"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">1000+</p>
                    <p className="text-sm text-muted-foreground">Pelanggan Aktif</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 border-border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Kecepatan Stabil</h3>
              <p className="text-muted-foreground">Koneksi internet super cepat dan stabil tanpa buffering</p>
            </Card>
            <Card className="p-6 border-border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Support 24/7</h3>
              <p className="text-muted-foreground">Tim support siap membantu kapan saja Anda membutuhkan</p>
            </Card>
            <Card className="p-6 border-border">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-foreground">Aman & Terpercaya</h3>
              <p className="text-muted-foreground">Jaringan aman dengan teknologi enkripsi terkini</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Customer Gallery Section */}
      <section className="py-16 bg-gradient-to-br from-muted/30 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Galeri Pelanggan Kami</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Ribuan keluarga di Indramayu telah mempercayai XL Satu untuk kebutuhan internet mereka
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Customer Photo 1 */}
            <div className="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://placehold.co/400x500?text=Happy+Indonesian+family+smiling+at+home+with+WiFi+router+in+modern+living+room"
                alt="Happy Indonesian family smiling at home with WiFi router in modern living room"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="font-semibold text-lg">Keluarga Bpk. Ahmad</p>
                  <p className="text-sm text-white/90">Pelanggan Paket Family 100 Mbps</p>
                </div>
              </div>
            </div>

            {/* Customer Photo 2 */}
            <div className="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://placehold.co/400x500?text=Young+Indonesian+professional+working+from+home+with+laptop+and+stable+internet+connection"
                alt="Young Indonesian professional working from home with laptop and stable internet connection"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="font-semibold text-lg">Ibu Siti - Pengusaha Online</p>
                  <p className="text-sm text-white/90">Pelanggan Paket Smart 50 Mbps</p>
                </div>
              </div>
            </div>

            {/* Customer Photo 3 */}
            <div className="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://placehold.co/400x500?text=Indonesian+teenagers+gaming+and+streaming+with+fast+WiFi+at+home+with+gaming+setup"
                alt="Indonesian teenagers gaming and streaming with fast WiFi at home with gaming setup"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="font-semibold text-lg">Keluarga Bpk. Dedi</p>
                  <p className="text-sm text-white/90">Pelanggan Paket Premium 200 Mbps</p>
                </div>
              </div>
            </div>

            {/* Customer Photo 4 */}
            <div className="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://placehold.co/400x500?text=Indonesian+elderly+couple+using+tablet+for+video+call+with+grandchildren+comfortable+home"
                alt="Indonesian elderly couple using tablet for video call with grandchildren in comfortable home"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="font-semibold text-lg">Bpk. & Ibu Hasan</p>
                  <p className="text-sm text-white/90">Pelanggan Paket Value 30 Mbps</p>
                </div>
              </div>
            </div>

            {/* Customer Photo 5 */}
            <div className="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://placehold.co/400x500?text=Indonesian+student+studying+online+with+laptop+and+books+in+bright+room+with+stable+connection"
                alt="Indonesian student studying online with laptop and books in bright room with stable connection"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="font-semibold text-lg">Putri - Mahasiswa</p>
                  <p className="text-sm text-white/90">Pelanggan Paket Starter 20 Mbps</p>
                </div>
              </div>
            </div>

            {/* Customer Photo 6 */}
            <div className="relative overflow-hidden rounded-2xl shadow-lg group">
              <img
                src="https://placehold.co/400x500?text=Indonesian+small+business+owner+managing+cafe+with+WiFi+service+for+customers+modern+interior"
                alt="Indonesian small business owner managing cafe with WiFi service for customers in modern interior"
                className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="font-semibold text-lg">Warung Kopi Mas Budi</p>
                  <p className="text-sm text-white/90">Pelanggan Paket Ultimate 300 Mbps</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid md:grid-cols-4 gap-6 mt-12 max-w-5xl mx-auto">
            <div className="text-center bg-white rounded-xl p-6 shadow-md">
              <p className="text-4xl font-bold text-primary mb-2">1000+</p>
              <p className="text-sm text-muted-foreground">Pelanggan Aktif</p>
            </div>
            <div className="text-center bg-white rounded-xl p-6 shadow-md">
              <p className="text-4xl font-bold text-primary mb-2">99.9%</p>
              <p className="text-sm text-muted-foreground">Uptime Jaringan</p>
            </div>
            <div className="text-center bg-white rounded-xl p-6 shadow-md">
              <p className="text-4xl font-bold text-primary mb-2">24/7</p>
              <p className="text-sm text-muted-foreground">Customer Support</p>
            </div>
            <div className="text-center bg-white rounded-xl p-6 shadow-md">
              <p className="text-4xl font-bold text-primary mb-2">5★</p>
              <p className="text-sm text-muted-foreground">Rating Pelanggan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Package Selection Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Pilih Paket Internet Anda</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Berbagai pilihan paket sesuai kebutuhan dan budget Anda
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <Button
              variant={activeCategory === "internet-only" ? "default" : "outline"}
              onClick={() => setActiveCategory("internet-only")}
              className="flex items-center gap-2"
            >
              <Wifi className="h-4 w-4" />
              Internet Only
            </Button>
            <Button
              variant={activeCategory === "bonus" ? "default" : "outline"}
              onClick={() => setActiveCategory("bonus")}
              className="flex items-center gap-2"
            >
              <Gift className="h-4 w-4" />
              Internet + Bonus Kuota
            </Button>
            <Button
              variant={activeCategory === "yearly" ? "default" : "outline"}
              onClick={() => setActiveCategory("yearly")}
              className="flex items-center gap-2"
            >
              <TrendingUp className="h-4 w-4" />
              Paket 1 Tahun
            </Button>
          </div>

          {/* Category Description */}
          <div className="max-w-3xl mx-auto mb-8">
            {activeCategory === "internet-only" && (
              <Card className="p-4 bg-blue-50 border-blue-200">
                <p className="text-center text-sm text-blue-900">
                  <strong>Internet Only:</strong> Paket internet rumah tanpa bonus tambahan, cocok untuk kebutuhan
                  browsing dan streaming dasar
                </p>
              </Card>
            )}
            {activeCategory === "bonus" && (
              <Card className="p-4 bg-purple-50 border-purple-200">
                <p className="text-center text-sm text-purple-900">
                  <strong>Internet + Bonus Kuota HP:</strong> Dapatkan kuota HP gratis yang bisa dibagikan ke keluarga,
                  plus kecepatan bonus hingga 6 bulan
                </p>
              </Card>
            )}
            {activeCategory === "yearly" && (
              <Card className="p-4 bg-green-50 border-green-200">
                <p className="text-center text-sm text-green-900">
                  <strong>Paket 1 Tahun:</strong> Hemat lebih banyak dengan berlangganan tahunan - Bayar 10 bulan,
                  nikmati 12 bulan penuh
                </p>
              </Card>
            )}
          </div>

          {/* Package Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {currentPackages.map((pkg) => (
              <Card
                key={pkg.id}
                className="p-6 hover:shadow-xl transition-shadow border-border bg-white relative overflow-hidden"
              >
                {/* Recommended Badge for yearly packages */}
                {activeCategory === "yearly" && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">
                    HEMAT
                  </div>
                )}

                <div className="space-y-4">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    {activeCategory === "bonus" && <Gift className="h-7 w-7 text-primary" />}
                    {activeCategory === "yearly" && <TrendingUp className="h-7 w-7 text-primary" />}
                    {activeCategory === "internet-only" && <Wifi className="h-7 w-7 text-primary" />}
                  </div>

                  <div className="text-center">
                    <h3 className="text-xl font-bold text-foreground mb-1">{pkg.name}</h3>
                    <p className="text-2xl font-bold text-primary mb-1">{pkg.speed}</p>
                    {"speedDetail" in pkg && pkg.speedDetail && (
                      <p className="text-xs text-muted-foreground mb-2">{pkg.speedDetail}</p>
                    )}
                    <p className="text-sm text-muted-foreground mb-2">{pkg.description}</p>
                  </div>

                  <div className="border-t border-border pt-4">
                    <p className="text-3xl font-bold text-center text-foreground mb-1">{pkg.price}</p>
                    <p className="text-sm text-center text-muted-foreground mb-4">
                      {"priceDetail" in pkg && pkg.priceDetail ? pkg.priceDetail : "/bulan"}
                    </p>

                    <div
                      className={`text-center py-2 px-3 rounded-lg mb-3 ${
                        pkg.hasInstallFee
                          ? "bg-amber-50 border border-amber-200"
                          : "bg-green-50 border border-green-200"
                      }`}
                    >
                      <p className={`text-sm font-semibold ${pkg.hasInstallFee ? "text-amber-700" : "text-green-700"}`}>
                        {pkg.installFee}
                      </p>
                    </div>

                    {"bonus" in pkg && pkg.bonus && (
                      <div className="text-center py-2 px-3 rounded-lg bg-purple-50 border border-purple-200">
                        <p className="text-sm font-semibold text-purple-700">{pkg.bonus}</p>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 text-sm text-muted-foreground pt-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>Unlimited Kuota</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>Support 24/7</span>
                    </div>
                    {activeCategory !== "internet-only" && (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                        <span>Bonus Kuota HP</span>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Area Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
              <p className="text-sm font-medium text-primary">Jangkauan Luas</p>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Area Coverage Kami</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Layanan XL Satu Indramayu tersedia di berbagai wilayah Kabupaten Indramayu
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Map Visual */}
            <Card className="p-6 border-border bg-gradient-to-br from-primary/5 to-accent/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Kabupaten Indramayu</h3>
                  <p className="text-sm text-muted-foreground">Jangkauan Coverage Area</p>
                </div>
              </div>

              <div className="relative rounded-xl overflow-hidden mb-6">
                <img
                  src="https://placehold.co/600x400?text=Interactive+Map+of+Indramayu+Regency+with+Coverage+Zones+Marked+in+Red"
                  alt="Interactive map of Indramayu regency with coverage zones marked in red"
                  className="w-full h-auto"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white rounded-lg border border-border">
                  <p className="text-2xl font-bold text-primary">{coverageAreas.desa.length}+</p>
                  <p className="text-xs text-muted-foreground">Desa</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border border-border">
                  <p className="text-2xl font-bold text-primary">{coverageAreas.perumahan.length}+</p>
                  <p className="text-xs text-muted-foreground">Perumahan</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg border border-border">
                  <p className="text-2xl font-bold text-primary">1000+</p>
                  <p className="text-xs text-muted-foreground">Pelanggan</p>
                </div>
              </div>
            </Card>

            {/* Coverage List */}
            <Card className="p-6 border-border">
              <div className="space-y-6">
                {/* Desa Section */}
                <div>
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-bold text-foreground">Desa & Kelurahan</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {coverageAreas.desa.map((area, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                        <p className="text-sm text-foreground">{area}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Perumahan Section */}
                <div>
                  <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-bold text-foreground">Perumahan & Komplek</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {coverageAreas.perumahan.map((area, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                      >
                        <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0" />
                        <p className="text-sm text-foreground">{area}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="text-center mt-10">
            <Card className="inline-block p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
              <p className="text-sm text-muted-foreground mb-2">Area Anda tidak ada di daftar?</p>
              <p className="text-base font-semibold text-foreground mb-4">
                Hubungi kami untuk pengecekan ketersediaan layanan di wilayah Anda
              </p>
              <Button size="sm" className="gap-2">
                <Send className="h-4 w-4" />
                Hubungi Sekarang
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Daftar Sekarang</h2>
              <p className="text-lg text-muted-foreground">
                Isi form di bawah ini dan kami akan segera menghubungi Anda via WhatsApp
              </p>
            </div>
            <Card className="p-8 border-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    placeholder="Masukkan nama lengkap Anda"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Lokasi Anda</Label>
                  <div className="flex gap-2">
                    <Input
                      id="location"
                      placeholder="Klik tombol untuk share lokasi"
                      value={formData.location}
                      readOnly
                      className="flex-1"
                    />
                    <Button type="button" onClick={handleGetLocation} disabled={isGettingLocation} variant="outline">
                      <MapPin className="h-4 w-4 mr-2" />
                      {isGettingLocation ? "Mencari..." : "Share Lokasi"}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Kami memerlukan lokasi Anda untuk memastikan area kami sudah terjangkau
                  </p>
                </div>

                <div className="space-y-4">
                  <Label>Pilih Paket Internet</Label>
                  <RadioGroup
                    value={formData.package}
                    onValueChange={(value) => setFormData({ ...formData, package: value })}
                  >
                    {/* Internet Only Packages */}
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <Wifi className="h-4 w-4 text-primary" />
                        Internet Only
                      </p>
                      {internetOnlyPackages.map((pkg) => (
                        <div
                          key={pkg.id}
                          className="flex items-center space-x-3 border border-border rounded-lg p-4 mb-2 hover:bg-accent/50 transition-colors cursor-pointer"
                        >
                          <RadioGroupItem value={pkg.id} id={pkg.id} />
                          <Label htmlFor={pkg.id} className="flex-1 cursor-pointer">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <p className="font-semibold text-foreground">
                                  {pkg.name} - {pkg.speed}
                                </p>
                                <p className="text-xs text-muted-foreground">{pkg.description}</p>
                                <p
                                  className={`text-xs mt-1 font-medium ${pkg.hasInstallFee ? "text-amber-600" : "text-green-600"}`}
                                >
                                  {pkg.installFee}
                                </p>
                              </div>
                              <p className="text-base font-bold text-primary whitespace-nowrap">{pkg.price}</p>
                            </div>
                          </Label>
                        </div>
                      ))}
                    </div>

                    {/* Bonus Packages */}
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <Gift className="h-4 w-4 text-primary" />
                        Internet + Bonus Kuota HP
                      </p>
                      {bonusPackages.map((pkg) => (
                        <div
                          key={pkg.id}
                          className="flex items-center space-x-3 border border-border rounded-lg p-4 mb-2 hover:bg-accent/50 transition-colors cursor-pointer"
                        >
                          <RadioGroupItem value={pkg.id} id={pkg.id} />
                          <Label htmlFor={pkg.id} className="flex-1 cursor-pointer">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <p className="font-semibold text-foreground">
                                  {pkg.name} - {pkg.speed}
                                </p>
                                <p className="text-xs text-purple-600 font-medium">{pkg.bonus}</p>
                                {"speedDetail" in pkg && pkg.speedDetail && (
                                  <p className="text-xs text-muted-foreground">{pkg.speedDetail}</p>
                                )}
                                <p
                                  className={`text-xs mt-1 font-medium ${pkg.hasInstallFee ? "text-amber-600" : "text-green-600"}`}
                                >
                                  {pkg.installFee}
                                </p>
                              </div>
                              <p className="text-base font-bold text-primary whitespace-nowrap">{pkg.price}</p>
                            </div>
                          </Label>
                        </div>
                      ))}
                    </div>

                    {/* Yearly Packages */}
                    <div className="mb-4">
                      <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-primary" />
                        Paket Berlangganan 1 Tahun
                      </p>
                      {yearlyPackages.map((pkg) => (
                        <div
                          key={pkg.id}
                          className="flex items-center space-x-3 border-2 border-primary/30 rounded-lg p-4 mb-2 hover:bg-accent/50 transition-colors cursor-pointer bg-green-50/30"
                        >
                          <RadioGroupItem value={pkg.id} id={pkg.id} />
                          <Label htmlFor={pkg.id} className="flex-1 cursor-pointer">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex-1">
                                <p className="font-semibold text-foreground">
                                  {pkg.name} - {pkg.speed}
                                </p>
                                <p className="text-xs text-purple-600 font-medium">{pkg.bonus}</p>
                                {"speedDetail" in pkg && pkg.speedDetail && (
                                  <p className="text-xs text-muted-foreground">{pkg.speedDetail}</p>
                                )}
                                <p className="text-xs text-green-600 font-medium">{pkg.priceDetail}</p>
                                <p className={`text-xs mt-1 font-medium text-green-600`}>{pkg.installFee}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-base font-bold text-primary whitespace-nowrap">{pkg.price}</p>
                                <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded">
                                  HEMAT
                                </span>
                              </div>
                            </div>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  <Send className="h-4 w-4 mr-2" />
                  Daftar via WhatsApp
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-lg bg-background flex items-center justify-center">
                  <Wifi className="h-6 w-6 text-foreground" />
                </div>
                <h3 className="text-xl font-bold">XL Satu Indramayu</h3>
              </div>
              <p className="text-sm text-background/70">
                Provider internet terpercaya di Indramayu dengan layanan berkualitas dan harga terjangkau.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Kontak</h4>
              <div className="space-y-2 text-sm text-background/70">
                <p>WhatsApp: 0877-3060-6647</p>
                <p>Email: info@xlsatuindramayu.com</p>
                <p>Alamat: Indramayu, Jawa Barat</p>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Jam Operasional</h4>
              <div className="space-y-2 text-sm text-background/70">
                <p>Senin - Sabtu: 08.00 - 20.00</p>
                <p>Minggu: 09.00 - 17.00</p>
                <p className="pt-2">Support 24/7 via WhatsApp</p>
              </div>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/70">
            <p>&copy; 2025 XL Satu Indramayu. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
