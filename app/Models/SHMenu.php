<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class SHMenu extends Model
{
    use HasFactory, SoftDeletes;
    
    protected $table = "sh_menu";
    protected $guarded = ['id'];

    public function SHMenuAccessUser(){
        return $this->hasMany(SHMenuAccessUser::class, 'user_id');
    }

    public function subMenu(){
        return $this->hasMany(SHMenu::class, 'parent_sh_menu_id');
    }

    public function parentMenu(){
        return $this->belongsTo(SHMenu::class, 'parent_sh_menu_id')->withTrashed();
    }

    protected $appends = ['parent_data'];
    public function getParentDataAttribute()
    {
        if (!$this->parent_sh_menu_id) {
            return;
        }
        return $this->parentMenu;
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
