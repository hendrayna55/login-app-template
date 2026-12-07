<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Facades\DB;

class SHMenuAccessRole extends Model
{
    use HasFactory, SoftDeletes;
    
    protected $table = "sh_menu_access_role";
    protected $guarded = ['id'];

    public function SHMenu(){
        return $this->belongsTo(SHMenu::class, 'sh_menu_id');
    }

    public function role(){
        return $this->belongsTo(Role::class, 'role_id');
    }

    /**
     * Function untuk mengambil semua akses menu dari user
     */
    public  function getAkses($id_role)
    {
        $role = Role::find($id_role);
        // Ambil menu utama dan akses user
        $result = DB::table('sh_menu')
                    ->leftJoin('sh_menu_access_role', function ($join) use ($role) {
                        $join->on('sh_menu.id', '=', 'sh_menu_access_role.sh_menu_id')
                            ->where('sh_menu_access_role.role_id', '=', $role->id);
                    })
                    ->where('sh_menu.is_active', 1)
                    ->where('sh_menu.is_main_menu', 1)  // Ambil hanya menu utama
                    ->select(
                        'sh_menu.id AS sh_menu_id',
                        DB::raw("IFNULL(sh_menu_access_role.role_id, $role->id) AS role_id"),
                        'sh_menu.name',
                        'sh_menu.path',
                        'sh_menu.icon',
                        'sh_menu.number',
                        'sh_menu.is_pro',
                        'sh_menu.is_new',
                        'sh_menu.is_dropdown',
                        'sh_menu.is_main_menu',
                        'sh_menu.is_sub_menu',
                        'sh_menu.parent_sh_menu_id',
                        'sh_menu.is_hidden',
                        'sh_menu.is_active',
                        DB::raw('IFNULL(sh_menu_access_role.can_open, 0) AS can_open'),
                        DB::raw('IFNULL(sh_menu_access_role.can_add, 0) AS can_add'),
                        DB::raw('IFNULL(sh_menu_access_role.can_edit, 0) AS can_edit'),
                        DB::raw('IFNULL(sh_menu_access_role.can_delete, 0) AS can_delete')
                    )
                    // ->orderBy('sh_menu.number')
                    // ->orderBy('sh_menu.priority')
                    ->orderByRaw('CAST(sh_menu.number AS UNSIGNED)') // Menggunakan CAST untuk mengurutkan sebagai angka
                    ->orderByRaw('CAST(sh_menu.priority AS UNSIGNED)') // Menggunakan CAST untuk mengurutkan sebagai angka
                    ->get();

        // Untuk setiap menu utama, kita akan ambil submenu jika ada
        $result->each(function ($menu) use ($role) {
            // Ambil submenu berdasarkan parent_sh_menu_id
            $subMenus = DB::table('sh_menu')
                        ->leftJoin('sh_menu_access_role', function ($join) use ($role) {
                            $join->on('sh_menu.id', '=', 'sh_menu_access_role.sh_menu_id')
                                ->where('sh_menu_access_role.role_id', '=', $role->id);
                        })
                        ->where('sh_menu.parent_sh_menu_id', $menu->sh_menu_id) // Menyaring berdasarkan parent
                        ->where('sh_menu.is_active', 1)
                        ->select(
                            'sh_menu.id AS sh_menu_id',
                            DB::raw("IFNULL(sh_menu_access_role.role_id, $role->id) AS role_id"),
                            'sh_menu.name',
                            'sh_menu.path',
                            'sh_menu.icon',
                            'sh_menu.number',
                            'sh_menu.is_pro',
                            'sh_menu.is_new AS new',
                            'sh_menu.is_dropdown',
                            'sh_menu.is_main_menu',
                            'sh_menu.is_sub_menu',
                            'sh_menu.parent_sh_menu_id',
                            'sh_menu.is_hidden',
                            DB::raw('IFNULL(sh_menu_access_role.can_open, 0) AS can_open'),
                            DB::raw('IFNULL(sh_menu_access_role.can_add, 0) AS can_add'),
                            DB::raw('IFNULL(sh_menu_access_role.can_edit, 0) AS can_edit'),
                            DB::raw('IFNULL(sh_menu_access_role.can_delete, 0) AS can_delete')
                        )
                        // ->orderBy('sh_menu.priority')
                        ->orderByRaw('CAST(sh_menu.number AS UNSIGNED)') // Menggunakan CAST untuk mengurutkan sebagai angka
                        ->orderByRaw('CAST(sh_menu.priority AS UNSIGNED)') // Menggunakan CAST untuk mengurutkan sebagai angka
                        ->get();

            // Jika ada submenu, masukkan pada key 'subMenu'
            if ($subMenus->isNotEmpty()) {
                $menu->subMenu = $subMenus;
            } else {
                $menu->subMenu = []; // Jika tidak ada submenu, set sebagai array kosong
            }
        });

        return $result;
    }

    /**
     * fungsi untuk melakukan check pada akses menu
     */
    public function statusAccess($id_role, $path = "/dashboard", $action = "open")
    {
        // GET DATA ROLE LOGIN
        $role = DB::table('roles')->where('id', '=', DB::raw($id_role))->first();

        $result = DB::table('sh_menu')
            ->leftJoin('sh_menu_access_role', function ($join) use ($role) {
                $join->on('sh_menu.id', '=', 'sh_menu_access_role.sh_menu_id');
                $join->on('sh_menu_access_role.role_id', '=', DB::raw($role->id));
            })
            ->where('sh_menu.is_active', '1')
            ->where('sh_menu.path', '=', DB::raw("'" . $path . "'"))
            ->select(
                'sh_menu.id AS id',
                DB::raw('IFNULL(sh_menu_access_role.can_' . $action . ',0) AS status_access')
            )
            ->orderby('sh_menu.priority')
            ->first();

        $returnResult = isset($result->status_access) ? $result->status_access : null;
        return $returnResult;
    }

    /**
     * Function relation about creator, updater, and deleter data
     */
    public function creator(){
        return $this->belongsTo(User::class, 'created_by')->withTrashed();
    }

    public function updater(){
        return $this->belongsTo(User::class, 'updated_by')->withTrashed();
    }

    public function deleter(){
        return $this->belongsTo(User::class, 'deleted_by')->withTrashed();
    }
}
