<?php

declare(strict_types=1);

namespace Sambaleaf\Catalog;

final class MenuItem
{
    /**
     * @param array{riceType:string,cookingMethod:string,spiceProfile:string,keyNote:string} $details
     */
    public function __construct(
        public readonly string $id,
        public readonly string $name,
        public readonly string $tamilName,
        public readonly string $subtitle,
        public readonly string $tagline,
        public readonly string $description,
        public readonly int $priceNumeric,
        public readonly string $image,
        public readonly string $badge,
        public readonly bool $isHalal,
        public readonly string $category,
        public readonly string $servingInfo,
        public readonly bool $availability,
        public readonly array $details
    ) {
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'tamilName' => $this->tamilName,
            'subtitle' => $this->subtitle,
            'tagline' => $this->tagline,
            'description' => $this->description,
            'priceNumeric' => $this->priceNumeric,
            'image' => $this->image,
            'badge' => $this->badge,
            'isHalal' => $this->isHalal,
            'category' => $this->category,
            'servingInfo' => $this->servingInfo,
            'availability' => $this->availability,
            'details' => $this->details,
        ];
    }
}
