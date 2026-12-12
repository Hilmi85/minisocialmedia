<?php

namespace Database\Seeders;

use App\Models\Comment;
use App\Models\Like;
use App\Models\Message;
use App\Models\Post;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DemoSeeder extends Seeder
{
    /**
     * A small, warm community so the interface can be explored immediately.
     */
    public function run(): void
    {
        $people = [
            ['name' => 'Ilham Pratama', 'email' => 'demo@aura.app'],
            ['name' => 'Sarah Maharani', 'email' => 'sarah@aura.app'],
            ['name' => 'Arka Rendra', 'email' => 'arka@aura.app'],
            ['name' => 'Maya Kirana', 'email' => 'maya@aura.app'],
            ['name' => 'Laras Ayu', 'email' => 'laras@aura.app'],
            ['name' => 'Bima Saputra', 'email' => 'bima@aura.app'],
            ['name' => 'Kirana Dewi', 'email' => 'kirana@aura.app'],
            ['name' => 'Nathan Wijaya', 'email' => 'nathan@aura.app'],
        ];

        $users = [];
        foreach ($people as $person) {
            $users[$person['email']] = User::firstOrCreate(
                ['email' => $person['email']],
                [
                    'name' => $person['name'],
                    'password' => Hash::make('password'),
                    'email_verified_at' => now(),
                ]
            );
        }

        $demo = $users['demo@aura.app'];

        $posts = [
            [
                'email' => 'sarah@aura.app',
                'minutes' => 9,
                'content' => "Pagi ini aku memutuskan berjalan tanpa tujuan. Ternyata kota menyimpan banyak cerita di sudut-sudutnya. Ada yang sedang tergesa, ada yang berhenti menikmati kopi. #senja #jalanpagi",
                'image' => 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1400&q=80',
                'comments' => [
                    ['email' => 'demo@aura.app', 'text' => 'Kalimat terakhirnya bikin aku ingin jalan sore ini.'],
                    ['email' => 'maya@aura.app', 'text' => 'Kota memang selalu punya cerita yang tidak kita minta.'],
                ],
                'likes' => ['demo@aura.app', 'arka@aura.app', 'maya@aura.app', 'laras@aura.app'],
            ],
            [
                'email' => 'arka@aura.app',
                'minutes' => 34,
                'content' => "Ada ide yang lahir dari kopi dingin dan percakapan setengah selesai. Mungkin itu yang dinamai proses. Tidak rapi, tapi hidup. #kopi #ide",
                'image' => 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80',
                'comments' => [
                    ['email' => 'kirana@aura.app', 'text' => 'Setengah selesai itu kadang justru bagian paling jujur.'],
                ],
                'likes' => ['demo@aura.app', 'sarah@aura.app', 'bima@aura.app'],
            ],
            [
                'email' => 'maya@aura.app',
                'minutes' => 76,
                'content' => "Buku yang kamu baca hari ini mungkin sedang menunggumu tiga tahun lalu. Waktu memang aneh, tapi ia tahu kapan kita siap. #buku #refleksi",
                'image' => 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1400&q=80',
                'comments' => [
                    ['email' => 'demo@aura.app', 'text' => 'Aku punya beberapa buku yang seperti menunggu dengan sabar.'],
                    ['email' => 'laras@aura.app', 'text' => 'Kadang buku datang tepat saat kita butuh cermin.'],
                ],
                'likes' => ['demo@aura.app', 'sarah@aura.app', 'arka@aura.app', 'nathan@aura.app'],
            ],
            [
                'email' => 'demo@aura.app',
                'minutes' => 128,
                'content' => "Hari ini aku belajar bahwa diam bukan berarti berhenti. Kadang kita hanya perlu ruang untuk tumbuh. #refleksi #tenang",
                'image' => 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1400&q=80',
                'comments' => [
                    ['email' => 'sarah@aura.app', 'text' => 'Kalimat ini datang di waktu yang tepat. Terima kasih, Ilham.'],
                    ['email' => 'arka@aura.app', 'text' => 'Ruang kosong itu ternyata bukan kehilangan.'],
                    ['email' => 'maya@aura.app', 'text' => 'Aku simpan kalimat ini untuk hari-hari yang terlalu ramai.'],
                ],
                'likes' => ['sarah@aura.app', 'arka@aura.app', 'maya@aura.app', 'laras@aura.app', 'bima@aura.app'],
            ],
            [
                'email' => 'laras@aura.app',
                'minutes' => 210,
                'content' => "Rumah bukan selalu tempat. Kadang ia adalah suara orang yang menyebut namamu dengan lembut. #rumah #cerita",
                'image' => null,
                'comments' => [
                    ['email' => 'demo@aura.app', 'text' => 'Ini hangat sekali, Laras.'],
                ],
                'likes' => ['demo@aura.app', 'sarah@aura.app', 'kirana@aura.app'],
            ],
            [
                'email' => 'bima@aura.app',
                'minutes' => 320,
                'content' => "Laut tidak pernah terburu-buru, tapi ia sampai ke mana-mana. Mungkin ada pelajaran di sana untuk hari Senin. #laut #pelajaran",
                'image' => 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
                'comments' => [],
                'likes' => ['arka@aura.app', 'nathan@aura.app'],
            ],
            [
                'email' => 'demo@aura.app',
                'minutes' => 430,
                'content' => "Membuat ruang kecil untuk diriku sendiri: meja rapi, teh hangat, dan satu halaman kosong. Ternyata cukup. #ruang #kebiasaan",
                'image' => 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=80',
                'comments' => [
                    ['email' => 'sarah@aura.app', 'text' => 'Satu halaman kosong adalah kemewahan yang sering terlupakan.'],
                    ['email' => 'nathan@aura.app', 'text' => 'Aku ingin mencoba ritual teh hangat ini.'],
                ],
                'likes' => ['maya@aura.app', 'laras@aura.app', 'kirana@aura.app', 'sarah@aura.app'],
            ],
            [
                'email' => 'kirana@aura.app',
                'minutes' => 620,
                'content' => "Kamu tidak harus punya jawaban untuk setiap pertanyaan. Kadang bertanya dengan baik sudah cukup. #pikiran #diskusi",
                'image' => null,
                'comments' => [
                    ['email' => 'demo@aura.app', 'text' => 'Pertanyaan yang baik memang membuka pintu, bukan menutupnya.'],
                ],
                'likes' => ['demo@aura.app', 'maya@aura.app', 'bima@aura.app'],
            ],
        ];

        foreach ($posts as $entry) {
            $author = $users[$entry['email']];

            $post = Post::firstOrCreate(
                ['user_id' => $author->id, 'content' => $entry['content']],
                ['image_url' => $entry['image']]
            );

            if (! $post->wasRecentlyCreated) {
                continue;
            }

            $createdAt = now()->subMinutes($entry['minutes']);
            $post->forceFill(['created_at' => $createdAt, 'updated_at' => $createdAt])->save();

            foreach ($entry['comments'] as $index => $comment) {
                $commenter = $users[$comment['email']];
                $commentModel = Comment::firstOrCreate(
                    ['user_id' => $commenter->id, 'post_id' => $post->id, 'content' => $comment['text']]
                );
                $commentAt = $createdAt->copy()->addMinutes(3 + ($index * 4));
                $commentModel->forceFill(['created_at' => $commentAt, 'updated_at' => $commentAt])->save();
            }

            foreach ($entry['likes'] as $index => $email) {
                $liker = $users[$email];
                $like = Like::firstOrCreate(
                    ['user_id' => $liker->id, 'post_id' => $post->id]
                );
                $likeAt = $createdAt->copy()->addMinutes(1 + $index);
                $like->forceFill(['created_at' => $likeAt, 'updated_at' => $likeAt])->save();
            }
        }

        $threads = [
            ['from' => 'sarah@aura.app', 'to' => 'demo@aura.app', 'minutes' => 6, 'text' => 'Ilham, tulisanmu tentang ruang kosong itu hangat. Aku jadi ikut menulis.'],
            ['from' => 'demo@aura.app', 'to' => 'sarah@aura.app', 'minutes' => 8, 'text' => 'Terima kasih, Sarah. Kadang hal kecil memang cukup.'],
            ['from' => 'sarah@aura.app', 'to' => 'demo@aura.app', 'minutes' => 10, 'text' => 'Aku simpan kalimat terakhirnya ya.'],
            ['from' => 'arka@aura.app', 'to' => 'demo@aura.app', 'minutes' => 24, 'text' => 'Kapan kita mulai proyek itu? Aku sudah punya beberapa bayangan.'],
            ['from' => 'demo@aura.app', 'to' => 'arka@aura.app', 'minutes' => 30, 'text' => 'Akhir pekan ini? Aku punya satu jam yang tenang.'],
            ['from' => 'maya@aura.app', 'to' => 'demo@aura.app', 'minutes' => 58, 'text' => 'Ada buku yang ingin aku rekomendasikan untukmu. Nanti aku bawa.'],
            ['from' => 'demo@aura.app', 'to' => 'maya@aura.app', 'minutes' => 64, 'text' => 'Aku tunggu. Terima kasih, Maya.'],
            ['from' => 'laras@aura.app', 'to' => 'demo@aura.app', 'minutes' => 92, 'text' => 'Terima kasih sudah membaca ceritaku. Itu berarti.'],
        ];

        foreach ($threads as $entry) {
            $sender = $users[$entry['from']];
            $receiver = $users[$entry['to']];

            $message = Message::firstOrCreate([
                'sender_id' => $sender->id,
                'receiver_id' => $receiver->id,
                'message_content' => $entry['text'],
            ]);

            $sentAt = now()->subMinutes($entry['minutes']);
            $message->forceFill(['created_at' => $sentAt, 'updated_at' => $sentAt])->save();
        }
    }
}
