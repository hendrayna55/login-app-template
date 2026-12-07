<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class SHVariabel extends Model
{
    use HasFactory, SoftDeletes;
    
    protected $table = "sh_variabel";
    protected $guarded = ['id'];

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
