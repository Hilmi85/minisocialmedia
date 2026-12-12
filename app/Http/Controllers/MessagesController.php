<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\Message;
use Tymon\JWTAuth\Facades\JWTAuth;

class MessagesController extends Controller
{
    public function store(Request $request)
    {
        $user = JWTAuth::parseToken()->authenticate();

        $validator = Validator::make($request->all(), [
            'receiver_id' => 'required',
            'message_content' => 'required|string|max:255'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()
            ], 400);
        }

        $message = Message::create([
            'sender_id' => $user->id,
            'receiver_id' => $request->receiver_id,
            'message_content' => $request->message_content
        ]);

        $message->load(['sender', 'receiver']);

        return response()->json([
            'success' => true,
            'message' => 'Berhasil mengirim pesan',
            'data' => $message
        ]);
    }

    public function show(int $id)
    {
        $message = Message::find($id);

        return response()->json([
            'success' => true,
            'message' => 'Berhasil menerima pesan',
            'data' => $message
        ]);
    }

    public function getMessages(int $user_id)
    {
        $messages = Message::where('receiver_id', $user_id)->get();

        return response()->json([
            'success' => true,
            'message' => 'Berhasil mengambil pesan-pesan by user',
            'data' => $messages
        ]);
    }

    /**
     * Inbox: one row per conversation partner with the latest message.
     */
    public function conversations()
    {
        $user = JWTAuth::parseToken()->authenticate();

        $messages = Message::where('sender_id', $user->id)
            ->orWhere('receiver_id', $user->id)
            ->with(['sender', 'receiver'])
            ->orderByDesc('created_at')
            ->get();

        $conversations = $messages
            ->groupBy(function (Message $message) use ($user) {
                return $message->sender_id === $user->id
                    ? $message->receiver_id
                    : $message->sender_id;
            })
            ->map(function ($thread, $partnerId) use ($user) {
                $last = $thread->first();
                $partner = $last->sender_id === $user->id
                    ? $last->receiver
                    : $last->sender;

                return [
                    'user' => $partner,
                    'last_message' => $last,
                    'unread' => $thread->where('receiver_id', $user->id)->count(),
                ];
            })
            ->filter(fn ($conversation) => $conversation['user'] !== null)
            ->values();

        return response()->json([
            'success' => true,
            'data' => $conversations,
        ]);
    }

    /**
     * Full two-way thread between the authenticated user and a partner.
     */
    public function conversation(int $user_id)
    {
        $user = JWTAuth::parseToken()->authenticate();

        $messages = Message::where(function ($query) use ($user, $user_id) {
                $query->where('sender_id', $user->id)
                    ->where('receiver_id', $user_id);
            })
            ->orWhere(function ($query) use ($user, $user_id) {
                $query->where('sender_id', $user_id)
                    ->where('receiver_id', $user->id);
            })
            ->with(['sender', 'receiver'])
            ->orderBy('created_at')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $messages,
        ]);
    }

    public function destroy(int $id)
    {
        Message::destroy($id);

        return response()->json([
            'success' => true,
            'message' => 'Message berhasil dihapus'
        ]);
    }
}
